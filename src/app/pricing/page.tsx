"use client";

import { useState, Fragment } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, PhoneCall, ChevronDown } from "lucide-react";
import Footer from "@/components/Footer";

const softwarePlans = [
  {
    name: "Small Firm",
    price: "₹2,990",
    users: "1 to 10 Users",
    credits: "1,000 Resume Credits",
    desc: "A full-featured plan for small teams getting started with Evality.",
    popular: false,
    cta: "Get Started",
    features: [
      "1 to 10 Users",
      "1,000 Resume Credits",
      "Basic Resume Scoring",
      "Standard Support",
    ],
  },
  {
    name: "Mid Size Firm",
    price: "₹11,990",
    users: "11 to 50 Users",
    credits: "4,500 Resume Credits",
    desc: "All the essentials for a feature-rich recruitment experience.",
    popular: false,
    cta: "Get Started",
    features: [
      "11 to 50 Users",
      "4,500 Resume Credits",
      "Advanced Resume Scoring",
      "Starter Calling Plan Access",
      "Global EDGE Network",
    ],
  },
  {
    name: "Large Agencies",
    price: "₹19,990",
    users: "50 and Above Users",
    credits: "9,000 Resume Credits",
    desc: "An advanced suite with multi-channel notifications, AI, and dedicated lines.",
    popular: true,
    cta: "Get Started",
    features: [
      "50 and Above Users",
      "9,000 Resume Credits",
      "Growth Calling Plan Access",
      "AI Rule-based Moderation",
      "In-depth Insights",
      "Dedicated Phone Lines",
    ],
  },
  {
    name: "Enterprise",
    price: "Custom",
    users: "Unlimited Users",
    credits: "Custom Resume Credits",
    desc: "State-of-the-art features plus higher concurrency and top-tier support.",
    popular: false,
    cta: "Contact Us",
    features: [
      "Unlimited Users",
      "Custom Resume Credits",
      "Scale Calling Plan Access",
      "10% Concurrency Included",
      "Single Sign On (SSO)",
      "Custom White-label Domain",
    ],
  },
];

const callingPlans = [
  { name: "Starter Plan", price: "₹4,999", minutes: "1,000 Minutes", line: "1 Phone Line, 1 Channel" },
  { name: "Growth Plan", price: "₹9,999", minutes: "2,200 Minutes", line: "1 Phone Line, 1 Channel" },
  { name: "Scale Plan", price: "₹19,999", minutes: "4,700 Minutes", line: "1 Phone Line, 2 Channels" },
];

const resumeTopups = [
  { resumes: "1,000", amount: "₹2,990", perResume: "₹2.99" },
  { resumes: "2,000", amount: "₹5,490", perResume: "₹2.74" },
  { resumes: "5,000", amount: "₹12,490", perResume: "₹2.49" },
  { resumes: "10,000", amount: "₹21,990", perResume: "₹2.19" },
];

const callingTopups = [
  { minutes: "2,000", amount: "₹9,500", perMin: "₹4.75" },
  { minutes: "5,000", amount: "₹22,500", perMin: "₹4.50" },
  { minutes: "10,000", amount: "₹42,500", perMin: "₹4.25" },
  { minutes: "20,000", amount: "₹80,000", perMin: "₹4.00" },
];

const comparisonSections = [
  {
    title: "Usage & Limits",
    rows: [
      { label: "Users Included", values: ["1 to 10", "11 to 50", "50+", "Unlimited"] },
      { label: "Resume Credits / month", values: ["1,000", "4,500", "9,000", "Custom"] },
      { label: "Resume Top-up (Base)", values: ["₹2.99/resume", "₹2.99/resume", "₹2.99/resume", "Custom"] },
      { label: "Resume Top-up (Volume)", values: ["₹2.19/resume", "₹2.19/resume", "₹2.19/resume", "Custom"] },
      { label: "No hidden costs", values: [true, true, true, true] },
    ],
  },
  {
    title: "Calling Plans & Add-ons",
    rows: [
      { label: "Per User Fee for Calling", values: ["None", "None", "None", "None"] },
      { label: "Starter Plan (₹4,999)", values: [true, true, true, true] },
      { label: "Growth Plan (₹9,999)", values: [false, true, true, true] },
      { label: "Scale Plan (₹19,999)", values: [false, false, true, true] },
      { label: "Extra Phone Line", values: ["₹1,500", "₹1,500", "₹1,500", "Custom"] },
      { label: "Extra Channel (same line)", values: ["₹1,000", "₹1,000", "₹1,000", "Custom"] },
    ],
  },
  {
    title: "Core Platform Features",
    rows: [
      { label: "Smart Resume Scoring", values: [true, true, true, true] },
      { label: "AI Voice Pre-Screening", values: [true, true, true, true] },
      { label: "Recruiter Copilot", values: [false, true, true, true] },
      { label: "Action Center", values: [true, true, true, true] },
      { label: "Agency-Ready Mode", values: [false, false, true, true] },
      { label: "Advanced Analytics", values: [false, false, true, true] },
      { label: "SSO / SAML", values: [false, false, false, true] },
      { label: "API Access", values: [false, false, false, true] },
    ],
  },
  {
    title: "Support",
    rows: [
      { label: "Email Support", values: [true, true, true, true] },
      { label: "Priority Support", values: [false, false, true, true] },
      { label: "Dedicated Account Manager", values: [false, false, false, true] },
      { label: "SLA Guarantee", values: [false, false, false, true] },
    ],
  },
];

const faqs = [
  { q: "How do I get started?", a: "Sign up and you can start using Evality immediately. Choose a plan that fits your agency and scale as you grow." },
  { q: "What happens if I exceed my resume credits?", a: "You can purchase Resume Top-up packs anytime. Rates start at ₹2.99/resume and go as low as ₹2.19/resume for the 10,000 pack." },
  { q: "Are there per-user fees for Calling Plans?", a: "No. Calling Plans are billed per agency, not per user. Your entire team shares the plan." },
  { q: "Can I use voice AI without text screening?", a: "Yes, Resume Scoring and Voice Pre-Screening work independently. You can use either or both." },
  { q: "What are Calling Top-up Plans?", a: "If you run out of calling minutes, you can buy top-ups from 2,000 to 20,000 minutes. Rates include Resume Scoring, AI Charges, Transcription, Analysis, and Telco Charges." },
  { q: "Do you offer multi-tenancy / agency mode?", a: "Yes, Agency-Ready Mode is available on the Large Agencies and Enterprise plans. It lets you run separate client pipelines." },
];

function CheckCircle({ highlighted = false }: { highlighted?: boolean }) {
  return (
    <div className={`w-5 h-5 rounded-full flex items-center justify-center ${highlighted ? "bg-[#6357D9]" : "bg-[#6357D9]/80"}`}>
      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 6L9 17l-5-5" />
      </svg>
    </div>
  );
}

function TableCell({ value, highlighted = false }: { value: boolean | string; highlighted?: boolean }) {
  if (typeof value === "string") return <span className={`text-[13px] font-medium ${highlighted ? "text-[#6357D9]" : "text-gray-700"}`}>{value}</span>;
  if (value) return <CheckCircle highlighted={highlighted} />;
  return <span className="text-gray-300">&mdash;</span>;
}

function FAQItem({ faq }: { faq: { q: string; a: string } }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-gray-200">
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between py-5 text-left cursor-pointer">
        <span className="text-[15px] font-medium text-gray-900">{faq.q}</span>
        <ChevronDown className={`w-5 h-5 text-gray-400 shrink-0 ml-4 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
      </button>
      <div className={`overflow-hidden transition-all duration-300 ${open ? "max-h-48 pb-5" : "max-h-0"}`}>
        <p className="text-gray-500 text-[14px] leading-relaxed">{faq.a}</p>
      </div>
    </div>
  );
}

export default function PricingPage() {
  const [activeTab, setActiveTab] = useState<"software" | "calling">("software");
  const [tableExpanded, setTableExpanded] = useState(false);

  return (
    <main className="flex-1 bg-[#FAFAFA]">

      <section className="relative pt-36 pb-10 px-6 lg:px-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl lg:text-[60px] font-display font-bold leading-[1.05] tracking-tight text-gray-900"
          >
            Simple, transparent, predictable
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-lg text-gray-500 max-w-xl mx-auto"
          >
            Know exactly what you pay &ndash; and why.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-10 inline-flex items-center bg-white border border-gray-200 rounded-full p-1 shadow-sm"
          >
            <button
              onClick={() => setActiveTab("software")}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-full text-[14px] font-semibold transition-all duration-200 ${
                activeTab === "software"
                  ? "text-white shadow-sm"
                  : "text-gray-500 hover:text-gray-700"
              }`}
              style={activeTab === "software" ? { background: "linear-gradient(135deg, #7B6FE0, #6357D9, #4A3FC0)" } : undefined}
            >
              <MessageSquare className="w-4 h-4" />
              Software Plans
            </button>
            <button
              onClick={() => setActiveTab("calling")}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-full text-[14px] font-semibold transition-all duration-200 ${
                activeTab === "calling"
                  ? "text-white shadow-sm"
                  : "text-gray-500 hover:text-gray-700"
              }`}
              style={activeTab === "calling" ? { background: "linear-gradient(135deg, #7B6FE0, #6357D9, #4A3FC0)" } : undefined}
            >
              <PhoneCall className="w-4 h-4" />
              Calling Add-ons
            </button>
          </motion.div>
        </div>
      </section>

      <AnimatePresence mode="wait">
        {activeTab === "software" ? (
          <motion.div key="software" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
            <section className="px-6 lg:px-10 pb-16">
              <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
                {softwarePlans.map((plan, i) => (
                  <motion.div
                    key={plan.name}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    className={`relative rounded-2xl p-7 flex flex-col bg-white ${
                      plan.popular
                        ? "border-2 border-[#6357D9] shadow-[0_4px_30px_rgba(99,87,217,0.12)]"
                        : "border border-gray-200"
                    }`}
                  >
                    {plan.popular && (
                      <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                        <span className="text-[12px] font-semibold text-white bg-[#6357D9] px-5 py-1.5 rounded-full whitespace-nowrap shadow-md">
                          Most Popular
                        </span>
                      </div>
                    )}

                    <h3 className="text-[20px] font-bold text-gray-900 mb-1.5">{plan.name}</h3>
                    <p className="text-[13px] text-gray-500 leading-relaxed mb-5 min-h-[40px]">{plan.desc}</p>

                    <div className="mb-1">
                      {plan.price === "Custom" ? (
                        <span className="text-[18px] font-bold text-gray-900">Custom Pricing</span>
                      ) : (
                        <div className="flex items-baseline gap-1">
                          <span className="text-[38px] font-bold text-gray-900 leading-none tracking-tight">{plan.price}</span>
                          <span className="text-[14px] text-gray-400">/month</span>
                        </div>
                      )}
                    </div>
                    <p className="text-[12px] text-gray-400 mb-5">{plan.users} &middot; {plan.credits}</p>

                    <a
                      href={plan.name === "Enterprise" ? "#contact" : "#demo"}
                      className={`w-full flex items-center justify-center py-2.5 rounded-lg text-[14px] font-semibold transition-all duration-200 mb-6 ${
                        plan.popular
                          ? "text-white hover:shadow-md"
                          : "text-gray-700 border border-gray-300 hover:border-gray-400 hover:bg-gray-50"
                      }`}
                      style={plan.popular ? { background: "linear-gradient(135deg, #7B6FE0, #6357D9, #4A3FC0)" } : undefined}
                    >
                      {plan.cta}
                    </a>

                    <div className="border-t border-gray-100 pt-5 flex-1">
                      <p className="text-[13px] font-bold text-gray-900 mb-3">{plan.name} Features</p>
                      <ul className="space-y-2.5">
                        {plan.features.map((f) => (
                          <li key={f} className="flex items-start gap-2.5 text-[13px] text-gray-600">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="shrink-0 mt-0.5">
                              <path d="M12 2l2.4 7.2H22l-6 4.8 2.4 7.2L12 16.4l-6.4 4.8 2.4-7.2-6-4.8h7.6L12 2z" fill={plan.popular ? "#6357D9" : "#9CA3AF"} />
                            </svg>
                            {f}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="max-w-7xl mx-auto mt-14">
                <p className="text-[13px] font-semibold text-[#6357D9] uppercase tracking-wider mb-2">Add-ons</p>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Resume Top-up Plans</h3>
                <p className="text-[14px] text-gray-500 mb-6">Buy more credits anytime. Higher volumes, lower rates.</p>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-0 bg-white rounded-2xl border border-gray-200 overflow-hidden">
                  {resumeTopups.map((r, i) => (
                    <div key={r.resumes} className={`relative p-5 flex flex-col ${i < resumeTopups.length - 1 ? "border-r border-gray-100" : ""} ${i === resumeTopups.length - 1 ? "bg-[#6357D9] text-white" : ""}`}>
                      <span className={`text-[11px] font-semibold uppercase tracking-wider mb-3 ${i === resumeTopups.length - 1 ? "text-white/60" : "text-gray-400"}`}>
                        {i === resumeTopups.length - 1 ? "Best Value" : `Pack ${i + 1}`}
                      </span>
                      <span className={`text-[28px] font-bold leading-none ${i === resumeTopups.length - 1 ? "text-white" : "text-gray-900"}`}>{r.resumes}</span>
                      <span className={`text-[12px] mt-0.5 mb-4 ${i === resumeTopups.length - 1 ? "text-white/50" : "text-gray-400"}`}>resumes</span>
                      <div className={`h-px w-full mb-4 ${i === resumeTopups.length - 1 ? "bg-white/20" : "bg-gray-100"}`} />
                      <span className={`text-[18px] font-bold ${i === resumeTopups.length - 1 ? "text-white" : "text-gray-900"}`}>{r.amount}</span>
                      <span className={`text-[13px] font-medium mt-0.5 ${i === resumeTopups.length - 1 ? "text-white/70" : "text-[#6357D9]"}`}>{r.perResume} / resume</span>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </motion.div>
        ) : (
          <motion.div key="calling" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
            <section className="px-6 lg:px-10 pb-16">
              <div className="max-w-5xl mx-auto">
                <h3 className="text-xl font-bold text-gray-900 mb-5">Calling Plans</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
                  {callingPlans.map((p, i) => (
                    <div key={p.name} className={`rounded-2xl p-6 bg-white flex flex-col ${i === 2 ? "border-2 border-[#6357D9] shadow-lg" : "border border-gray-200"}`}>
                      <h4 className="text-[17px] font-bold text-gray-900 mb-1">{p.name}</h4>
                      <div className="flex items-baseline gap-1 mb-3">
                        <span className="text-[32px] font-bold text-gray-900 leading-none">{p.price}</span>
                        <span className="text-[13px] text-gray-400">/month</span>
                      </div>
                      <div className="space-y-2 text-[13px] text-gray-600 mb-5">
                        <div className="flex items-center gap-2">
                          <CheckCircle />
                          {p.minutes}
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle />
                          FREE &ndash; {p.line}
                        </div>
                      </div>
                      <a
                        href="#demo"
                        className="mt-auto w-full flex items-center justify-center py-2.5 rounded-lg text-[14px] font-semibold text-gray-700 border border-gray-300 hover:border-gray-400 hover:bg-gray-50 transition-all"
                      >
                        Get Started
                      </a>
                    </div>
                  ))}
                </div>

                <div className="bg-white rounded-xl border border-gray-200 p-5 mb-8">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[13px] text-gray-600">
                    <div className="flex items-start gap-2"><span className="text-[#6357D9] font-bold">1.</span> No Per User Fee for Calling Plans</div>
                    <div className="flex items-start gap-2"><span className="text-[#6357D9] font-bold">2.</span> Calling rates as low as ₹4/min (includes AI, Transcription, Telco)</div>
                    <div className="flex items-start gap-2"><span className="text-[#6357D9] font-bold">3.</span> Extra Phone Line &ndash; ₹1,500</div>
                    <div className="flex items-start gap-2"><span className="text-[#6357D9] font-bold">4.</span> Extra Channel on same phone line &ndash; ₹1,000</div>
                  </div>
                </div>

                <p className="text-[13px] font-semibold text-[#6357D9] uppercase tracking-wider mb-2">Need more minutes?</p>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Calling Top-up Plans</h3>
                <p className="text-[14px] text-gray-500 mb-6">Includes AI, Transcription, Analysis &amp; Telco charges.</p>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-0 bg-white rounded-2xl border border-gray-200 overflow-hidden">
                  {callingTopups.map((c, i) => (
                    <div key={c.minutes} className={`relative p-5 flex flex-col ${i < callingTopups.length - 1 ? "border-r border-gray-100" : ""} ${i === callingTopups.length - 1 ? "bg-[#6357D9] text-white" : ""}`}>
                      <span className={`text-[11px] font-semibold uppercase tracking-wider mb-3 ${i === callingTopups.length - 1 ? "text-white/60" : "text-gray-400"}`}>
                        {i === callingTopups.length - 1 ? "Best Value" : `Pack ${i + 1}`}
                      </span>
                      <span className={`text-[28px] font-bold leading-none ${i === callingTopups.length - 1 ? "text-white" : "text-gray-900"}`}>{c.minutes}</span>
                      <span className={`text-[12px] mt-0.5 mb-4 ${i === callingTopups.length - 1 ? "text-white/50" : "text-gray-400"}`}>minutes</span>
                      <div className={`h-px w-full mb-4 ${i === callingTopups.length - 1 ? "bg-white/20" : "bg-gray-100"}`} />
                      <span className={`text-[18px] font-bold ${i === callingTopups.length - 1 ? "text-white" : "text-gray-900"}`}>{c.amount}</span>
                      <span className={`text-[13px] font-medium mt-0.5 ${i === callingTopups.length - 1 ? "text-white/70" : "text-[#6357D9]"}`}>{c.perMin} / min</span>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </motion.div>
        )}
      </AnimatePresence>

      <section className="px-6 lg:px-10 pb-16">
        <div className="max-w-7xl mx-auto">
          <div className="mb-10">
            <p className="text-[13px] font-semibold text-[#6357D9] uppercase tracking-wider mb-2">Pricing plans</p>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900">
              Detailed Plan Comparison
            </h2>
          </div>

          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm">
            <table className="w-full">
              <thead>
                <tr>
                  <th className="p-0 w-[28%]" />
                  {softwarePlans.map((t) => (
                    <th key={`badge-${t.name}`} className="p-0 w-[18%]">
                      {t.popular && (
                        <div className="bg-[#7B6FE0] rounded-t-2xl text-center py-2">
                          <span className="text-[11px] font-semibold text-white tracking-wide">Most Popular</span>
                        </div>
                      )}
                    </th>
                  ))}
                </tr>
                <tr>
                  <th className="sticky top-16 z-30 bg-white text-left py-5 px-6 w-[28%] border-b border-gray-200" />
                  {softwarePlans.map((t) => (
                    <th
                      key={t.name}
                      className={`sticky top-16 z-30 text-center px-3 border-b border-gray-200 w-[18%] ${
                        t.popular ? "bg-[#6357D9] py-4" : "bg-white py-5"
                      }`}
                    >
                      <span className={`text-[14px] font-bold block ${t.popular ? "text-white" : "text-gray-900"}`}>
                        {t.name}
                      </span>
                      <span className={`text-[11px] block mt-0.5 ${t.popular ? "text-white/60" : "text-gray-400"}`}>
                        {t.price === "Custom" ? "Custom pricing" : `${t.price}/month`}
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {(tableExpanded ? comparisonSections : comparisonSections.slice(0, 2)).map((group) => (
                  <Fragment key={group.title}>
                    <tr>
                      <td colSpan={5} className="pt-8 pb-3 px-6">
                        <span className="text-[15px] font-bold text-gray-900">{group.title}</span>
                      </td>
                    </tr>
                    {group.rows.map((row) => (
                      <tr key={row.label} className="border-b border-gray-100">
                        <td className="py-3.5 px-6 text-[13px] text-gray-600">{row.label}</td>
                        {row.values.map((val, vi) => (
                          <td
                            key={vi}
                            className={`py-3.5 px-3 text-center ${
                              softwarePlans[vi].popular
                                ? "bg-[#6357D9]/[0.03] border-l border-r border-[#6357D9]/10"
                                : ""
                            }`}
                          >
                            <div className="flex items-center justify-center">
                              <TableCell value={val} highlighted={softwarePlans[vi].popular} />
                            </div>
                          </td>
                        ))}
                      </tr>
                    ))}
                  </Fragment>
                ))}
              </tbody>
            </table>

            <div className="flex justify-center py-5 border-t border-gray-100">
              <button
                onClick={() => setTableExpanded(!tableExpanded)}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-[13px] font-semibold text-white transition-all hover:shadow-md cursor-pointer"
                style={{ background: "linear-gradient(135deg, #7B6FE0, #6357D9, #4A3FC0)" }}
              >
                {tableExpanded ? "Collapse" : "Expand All"} Features
                <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${tableExpanded ? "rotate-180" : ""}`} />
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 lg:px-10 pb-20">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-display font-bold text-center mb-10 text-gray-900">
            Frequently Asked Questions
          </h2>
          {faqs.map((faq) => (
            <FAQItem key={faq.q} faq={faq} />
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
