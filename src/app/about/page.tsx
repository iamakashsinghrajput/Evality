"use client";

import { motion } from "framer-motion";
import { Zap, Target, Layers, Shield } from "lucide-react";
import Footer from "@/components/Footer";

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.5 },
};

const values = [
  { icon: <Zap className="w-6 h-6" />, title: "Speed", desc: "Scan and score candidates in minutes, not days." },
  { icon: <Target className="w-6 h-6" />, title: "Accuracy", desc: "JD-matched scoring with 92% intent accuracy." },
  { icon: <Layers className="w-6 h-6" />, title: "Automation", desc: "Score, pre-screen, track\u2014completely hands-free." },
  { icon: <Shield className="w-6 h-6" />, title: "Trust", desc: "Your candidate data stays yours. Always." },
];

const stats = [
  { value: "70%", label: "Reduction in recruiter screening time across agencies using Evality." },
  { value: "6X", label: "Faster candidate shortlisting compared to manual resume reading." },
  { value: "92%", label: "Accuracy in AI-driven candidate intent analysis during voice calls." },
];

const storyPoints = [
  "Automate outreach and first-round screening calls",
  "Help recruiters work smarter with an AI copilot",
  "Turn internal resume databases into a goldmine",
  "Track every candidate from screening to joining",
];

const team = [
  { name: "Punit Huggi", role: "Founder & CEO", desc: "10+ years in staffing. Built Evality from real agency pain points." },
  { name: "Engineering", role: "AI & Platform", desc: "Building the AI engine, voice systems, and recruiter tools." },
  { name: "Product", role: "Design & UX", desc: "Crafting workflows recruiters actually want to use." },
  { name: "Growth", role: "Sales & Support", desc: "Helping agencies onboard and scale with Evality." },
];

export default function AboutPage() {
  return (
    <main className="flex-1 bg-white">

      <section className="relative pt-32 pb-20 px-6 lg:px-10 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-[radial-gradient(ellipse_at_top,rgba(99,87,217,0.06)_0%,transparent_70%)] pointer-events-none" />

        <div className="relative z-10 max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16">
            <motion.div {...fadeUp} className="max-w-2xl">
              <span className="text-[13px] font-semibold text-[#6357D9] uppercase tracking-wider mb-4 block">We are Evality</span>
              <h1 className="text-[40px] md:text-[52px] lg:text-[60px] font-bold leading-[1.05] tracking-tight text-gray-900">
                We set out to build<br />
                <span className="text-gray-400">a better way to hire</span>
              </h1>
            </motion.div>
            <motion.p {...fadeUp} transition={{ delay: 0.15 }} className="text-[16px] text-gray-500 leading-relaxed max-w-sm lg:pb-2">
              Together with recruitment agencies across India&mdash;we&apos;re reinventing how staffing works, end to end.
            </motion.p>
          </div>

          <motion.div
            {...fadeUp}
            transition={{ delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-4 rounded-3xl overflow-hidden"
          >
            <div className="bg-gradient-to-br from-[#6357D9]/10 to-[#6357D9]/5 rounded-3xl h-64 md:h-80 flex items-center justify-center">
              <div className="text-center">
                <div className="w-20 h-20 rounded-full bg-[#6357D9]/15 flex items-center justify-center mx-auto mb-4">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#6357D9" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                </div>
                <p className="text-[14px] font-medium text-[#6357D9]">Built by recruiters, for recruiters</p>
              </div>
            </div>
            <div className="bg-gradient-to-br from-gray-100 to-gray-50 rounded-3xl h-64 md:h-80 flex items-center justify-center">
              <div className="text-center">
                <div className="w-20 h-20 rounded-full bg-gray-200/60 flex items-center justify-center mx-auto mb-4">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#374151" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
                  </svg>
                </div>
                <p className="text-[14px] font-medium text-gray-600">Powered by AI, grounded in reality</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="px-6 lg:px-10 py-24 bg-[#FAFAFA]">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-16">
            <motion.div {...fadeUp} className="lg:w-1/3">
              <h2 className="text-[36px] md:text-[44px] font-bold text-gray-900 leading-tight tracking-tight mb-2">
                Our Story
              </h2>
              <div className="w-8 h-1 rounded-full bg-[#6357D9] mb-6" />
            </motion.div>

            <motion.div {...fadeUp} transition={{ delay: 0.1 }} className="lg:w-2/3">
              <p className="text-[17px] text-gray-600 leading-relaxed mb-6 font-medium">
                Punit Huggi, our founder, spent years running a staffing firm. Tired of tool fatigue and chaos, they envisioned a single system that could:
              </p>
              <ul className="space-y-3 mb-8">
                {storyPoints.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#6357D9] mt-2.5 shrink-0" />
                    <span className="text-[16px] text-gray-600 leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>
              <p className="text-[16px] text-gray-500 leading-relaxed mb-8">
                Today, Evality offers smart resume scoring, AI voice pre-screening, a recruiter copilot, and a full Action Center&mdash;everything agencies do manually, automated. Built by recruiters. For recruiters.
              </p>

              <div className="flex items-center gap-4 p-5 bg-white rounded-2xl border border-gray-200">
                <div className="w-12 h-12 rounded-full bg-[#6357D9]/10 flex items-center justify-center text-[#6357D9] shrink-0 text-[18px] font-bold">
                  PH
                </div>
                <div>
                  <p className="text-[14px] font-bold text-gray-900">Punit Huggi</p>
                  <p className="text-[12px] text-gray-500">Founder &amp; CEO</p>
                </div>
              </div>
              <p className="mt-4 text-[15px] text-gray-500 italic leading-relaxed">
                &ldquo;Our goal is to build a better recruitment system&mdash;one that&apos;s simpler, faster, and lets agencies focus on what they do best: placing great candidates.&rdquo;
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="px-6 lg:px-10 py-24">
        <div className="max-w-6xl mx-auto">
          <motion.div {...fadeUp} className="mb-12">
            <span className="text-[13px] font-semibold text-[#6357D9] uppercase tracking-wider italic">Numbers speak for themselves</span>
          </motion.div>

          <div className="space-y-0 border-t border-gray-200">
            {stats.map((s, i) => (
              <motion.div
                key={s.value}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col md:flex-row md:items-center gap-4 md:gap-12 py-10 border-b border-gray-200"
              >
                <span className="text-[48px] md:text-[56px] font-bold text-gray-900 leading-none tracking-tight md:w-48 shrink-0">
                  {s.value}
                </span>
                <p className="text-[16px] text-gray-500 leading-relaxed max-w-md">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 lg:px-10 py-24 bg-[#FAFAFA]">
        <div className="max-w-5xl mx-auto">
          <motion.div {...fadeUp} className="text-center mb-14">
            <span className="text-[13px] font-semibold text-[#6357D9] uppercase tracking-wider">Our Values</span>
            <h2 className="text-2xl md:text-3xl font-bold mt-3 text-gray-900">What drives us every day</h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-white border border-gray-200 rounded-2xl p-6 hover:border-[#6357D9]/25 hover:shadow-md transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-[#6357D9]/8 flex items-center justify-center text-[#6357D9] mb-4">
                  {v.icon}
                </div>
                <h3 className="text-[16px] font-bold text-gray-900 mb-1.5">{v.title}</h3>
                <p className="text-[13px] text-gray-500 leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 lg:px-10 py-24">
        <div className="max-w-5xl mx-auto">
          <motion.div {...fadeUp} className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Small team, <span className="text-[#6357D9]">big mission</span>
            </h2>
            <p className="text-[16px] text-gray-500 max-w-2xl mx-auto">
              We&apos;re a focused team of engineers, recruiters, and AI researchers. Every feature comes from real agency pain points.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {team.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="text-center bg-[#FAFAFA] rounded-2xl border border-gray-200 p-6 hover:border-[#6357D9]/20 transition-colors"
              >
                <div className="w-16 h-16 rounded-full bg-[#6357D9]/8 flex items-center justify-center mx-auto mb-4 text-[18px] font-bold text-[#6357D9]">
                  {t.name.split(" ").map(n => n[0]).join("")}
                </div>
                <h3 className="text-[15px] font-bold text-gray-900">{t.name}</h3>
                <p className="text-[12px] font-medium text-[#6357D9] mb-2">{t.role}</p>
                <p className="text-[13px] text-gray-500 leading-relaxed">{t.desc}</p>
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
                <p className="text-[13px] font-semibold text-[#8A81E6] uppercase tracking-wider mb-4">Join us on this journey</p>
                <h2 className="font-display text-[32px] md:text-[42px] lg:text-[48px] font-bold leading-[1.1] tracking-[-0.02em] text-white mb-5">
                  Be part of the future of recruitment.
                </h2>
                <p className="text-[15px] md:text-[17px] text-gray-400 leading-relaxed mb-8 max-w-lg">
                  See how Evality&apos;s smart resume scoring, AI voice pre-screening, and action center work for your agency.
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
