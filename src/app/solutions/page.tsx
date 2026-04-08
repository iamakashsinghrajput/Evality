"use client";

import { motion } from "framer-motion";
import { Clock, PhoneOff, UserX, Activity, X, Check, TrendingUp } from "lucide-react";
import Footer from "@/components/Footer";

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.5 },
};

const problems = [
  {
    icon: <Clock className="w-5 h-5" />,
    title: "Wasted Hours",
    label: "Endless hours lost reading and filtering resumes manually.",
  },
  {
    icon: <PhoneOff className="w-5 h-5" />,
    title: "Phone Tag",
    label: "Continuous missed calls and scheduling conflicts with candidates.",
  },
  {
    icon: <UserX className="w-5 h-5" />,
    title: "Lost Candidates",
    label: "Top talent falling through the cracks in messy spreadsheets.",
  },
  {
    icon: <Activity className="w-5 h-5" />,
    title: "Blind Spots",
    label: "Zero real-time visibility into the actual health of your pipeline.",
  },
];

const comparison = [
  {
    category: "Resume Screening",
    without: "Read 500 resumes manually, 2-3 days per role",
    with: "AI scores all resumes against JD in seconds",
  },
  {
    category: "Candidate Calls",
    without: "Recruiters make 50+ calls/day, phone tag, no-shows",
    with: "AI calls candidates, assesses intent & communication",
  },
  {
    category: "Scoring & Ranking",
    without: "Gut feeling, inconsistent evaluations",
    with: "Objective scoring on JD match, experience, education",
  },
  {
    category: "Follow-ups",
    without: "Spreadsheets, sticky notes, lost candidates",
    with: "Action Center tracks candidate from screen to join",
  },
  {
    category: "Pipeline Visibility",
    without: "Chase recruiters for updates, weekly status meetings",
    with: "Real-time dashboard: Sent, Interviewing, Offered, Joined",
  },
  {
    category: "Scaling",
    without: "Hire more recruiters to handle more clients",
    with: "Agency-ready mode: separate pipelines, same team",
  },
];

const useCases = [
  {
    title: "Contract Staffing",
    desc: "Score resumes against contract JDs, AI pre-screen on availability and skills, and track progress through the Action Center. Fill roles in hours, not days.",
    stat: "70%",
    statLabel: "Faster Placement",
  },
  {
    title: "Permanent Placement",
    desc: "Smart resume scoring on JD match, experience, and education. AI voice pre-screening assesses communication and intent, delivering a ranked shortlist.",
    stat: "6X",
    statLabel: "Faster Shortlisting",
  },
  {
    title: "Executive Search",
    desc: "Score senior profiles on leadership experience, company tier, and domain expertise. The recruiter copilot establishes first contact for top candidates.",
    stat: "92%",
    statLabel: "Intent Accuracy",
  },
  {
    title: "Agency-Ready Mode",
    desc: "Operate multiple client accounts with separate role pipelines. Each client gets dedicated JDs, scoring, pre-screening, and action tracking.",
    stat: "50%",
    statLabel: "Less Admin Work",
  },
];

export default function SolutionsPage() {
  return (
    <main className="flex-1 bg-[#FAFAFA] font-sans">

      <section className="relative pt-32 pb-20 px-6 lg:px-10 overflow-hidden bg-white border-b border-gray-100">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-[radial-gradient(ellipse_at_top,rgba(99,87,217,0.06)_0%,transparent_70%)] pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <motion.div {...fadeUp} className="flex justify-center mb-6">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#6357D9]/5 border border-[#6357D9]/15 text-[11px] font-bold tracking-widest uppercase text-[#6357D9] shadow-sm">
              The Evality Solution
            </span>
          </motion.div>
          <motion.h1
            {...fadeUp}
            transition={{ delay: 0.1 }}
            className="text-[40px] md:text-[56px] lg:text-[64px] font-bold leading-[1.05] tracking-tight text-gray-900 mb-6 text-balance"
          >
            Hiring is broken.<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6357D9] to-[#8A81E6]">
              Evality fixes it.
            </span>
          </motion.h1>
          <motion.p
            {...fadeUp}
            transition={{ delay: 0.2 }}
            className="text-[17px] md:text-[19px] text-gray-500 max-w-2xl mx-auto leading-relaxed font-light"
          >
            Recruitment agencies lose thousands of hours every year on manual screening, phone tag, and spreadsheet chaos. Here&apos;s how we automate the heavy lifting.
          </motion.p>
        </div>
      </section>

      <section className="px-6 lg:px-10 py-16 -mt-8 relative z-20">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {problems.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col bg-white border border-gray-200/80 rounded-2xl p-6 shadow-[0_4px_20px_rgba(0,0,0,0.02)] hover:border-gray-300 transition-colors"
            >
              <div className="w-10 h-10 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center shrink-0 mb-4 text-gray-500">
                {p.icon}
              </div>
              <h3 className="text-[15px] font-bold text-gray-900 mb-1.5">{p.title}</h3>
              <p className="text-[13px] text-gray-500 leading-relaxed">{p.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="px-6 lg:px-10 py-24">
        <div className="max-w-6xl mx-auto">
          <motion.div {...fadeUp} className="text-center mb-16">
            <h2 className="text-[32px] md:text-[44px] font-bold text-gray-900 tracking-tight">
              Manual Hiring vs <span className="text-[#6357D9]">Evality</span>
            </h2>
            <p className="text-[17px] text-gray-500 mt-4">The difference between grinding and scaling.</p>
          </motion.div>

          <div className="flex flex-col lg:flex-row gap-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex-1 bg-white border border-gray-200 rounded-3xl p-8 md:p-10 shadow-sm"
            >
              <div className="flex items-center gap-3 mb-8 pb-6 border-b border-gray-100">
                <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center text-red-500">
                  <X className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">The Old Way</h3>
                  <p className="text-sm text-gray-500">Slow, manual, and inconsistent.</p>
                </div>
              </div>
              <div className="space-y-6">
                {comparison.map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="mt-1 shrink-0"><X className="w-4 h-4 text-red-400" /></div>
                    <div>
                      <div className="text-[12px] font-bold text-gray-400 uppercase tracking-wider mb-1">{item.category}</div>
                      <div className="text-[14px] text-gray-600 font-medium">{item.without}</div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex-1 bg-gray-950 rounded-3xl p-8 md:p-10 shadow-xl relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#6357D9]/20 blur-[80px] rounded-full pointer-events-none" />
              <div className="relative z-10 flex items-center gap-3 mb-8 pb-6 border-b border-white/10">
                <div className="w-12 h-12 rounded-full bg-[#6357D9] flex items-center justify-center text-white shadow-[0_0_20px_rgba(99,87,217,0.4)]">
                  <Check className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">With Evality</h3>
                  <p className="text-sm text-gray-400">Automated, fast, and precise.</p>
                </div>
              </div>
              <div className="relative z-10 space-y-6">
                {comparison.map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="mt-1 shrink-0"><Check className="w-4 h-4 text-[#27C93F]" /></div>
                    <div>
                      <div className="text-[12px] font-bold text-gray-500 uppercase tracking-wider mb-1">{item.category}</div>
                      <div className="text-[14px] text-gray-200 font-medium">{item.with}</div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-24 px-6 lg:px-10 bg-white border-y border-gray-100">
        <div className="max-w-6xl mx-auto">
          <motion.div {...fadeUp} className="text-center mb-16">
            <h2 className="text-[32px] md:text-[44px] font-bold text-gray-900 tracking-tight mb-4">
              Built for how agencies <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6357D9] to-indigo-400">actually hire</span>
            </h2>
            <p className="text-[17px] text-gray-500 max-w-2xl mx-auto">
              Whether you place contractors, executives, or run RPO for clients&mdash;Evality adapts to your specific workflow.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {useCases.map((uc, i) => (
              <motion.div
                key={uc.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative bg-[#FAFAFA] rounded-3xl border border-gray-200/80 p-8 hover:bg-white hover:border-[#6357D9]/30 hover:shadow-[0_8px_30px_rgba(99,87,217,0.08)] transition-all duration-300 overflow-hidden"
              >
                <div className="absolute top-8 right-8 text-right">
                  <div className="flex items-center justify-end gap-1 text-[#6357D9] mb-1">
                    <TrendingUp className="w-5 h-5" strokeWidth={3} />
                    <span className="text-[28px] font-bold tracking-tight leading-none">{uc.stat}</span>
                  </div>
                  <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">{uc.statLabel}</span>
                </div>
                <div className="pr-28">
                  <h3 className="text-[20px] font-bold text-gray-900 mb-3">{uc.title}</h3>
                  <p className="text-[15px] text-gray-500 leading-relaxed">{uc.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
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
                  Your competitors aren&apos;t screening manually anymore.
                </h2>
                <p className="text-[15px] md:text-[17px] text-gray-400 leading-relaxed mb-8 max-w-lg">
                  Every day without automation is lost placements, lost revenue, and lost candidates. See how Evality transforms your agency in 15 minutes.
                </p>
                <div className="flex flex-col sm:flex-row items-start gap-3">
                  <a
                    href="#demo"
                    className="group inline-flex items-center justify-center gap-2 px-7 py-3 text-[15px] font-semibold text-white rounded-full transition-all shadow-[0_4px_14px_rgba(99,87,217,0.3)] hover:shadow-[0_6px_20px_rgba(99,87,217,0.4)]"
                    style={{ background: "linear-gradient(135deg, #7B6FE0, #6357D9, #4A3FC0)" }}
                  >
                    Book a Demo
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-0.5 transition-transform">
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </a>
                  <a
                    href="#demo"
                    className="inline-flex items-center justify-center gap-2 px-7 py-3 text-[15px] font-semibold text-gray-300 border border-gray-700 rounded-full hover:border-gray-500 hover:text-white transition-all"
                  >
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
