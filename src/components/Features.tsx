"use client"

import { motion } from "framer-motion";

const features = [
  {
    title: "AI Voice Pre-Screening",
    description:
      "Automated pre-screening calls that engage candidates naturally, assess communication, and summarise responses—all without recruiter intervention. Reduces screening time by 70% with 92% accuracy in candidate intent analysis.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
      </svg>
    ),
  },
  {
    title: "Smart Resume Scoring",
    description:
      "Evality's AI ranks and scores candidates instantly based on role match, experience depth, and soft skills inferred from resume context. Shortlists top candidates 6X faster, improving match quality by 40%.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
        <path d="M11 8v6M8 11h6" />
      </svg>
    ),
  },
  {
    title: "Recruiter Copilot",
    description:
      "Your personal AI assistant that helps you reach out to candidates with ease, establish first contact for intent, and suggest next steps. Increases recruiter efficiency by 3X and boosts response rates by 28%.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
        <path d="M18 2l.75 2.25L21 5l-2.25.75L18 8l-.75-2.25L15 5l2.25-.75L18 2z" />
      </svg>
    ),
  },
  {
    title: "Action Center",
    description:
      "Gain complete visibility into every candidate's progress across roles and engage them proactively to ensure transparency and on-time joining. Improves candidate communication by 65% and reduces delayed joining by 40%.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M3 9h18" />
        <path d="M9 21V9" />
      </svg>
    ),
  },
  {
    title: "Agency-Ready Mode",
    description:
      "Operate multiple client accounts with separate role pipelines. Cuts admin time per client by 50% and increases client satisfaction by 35%.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
        <path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2" />
      </svg>
    ),
  },
];

export default function App() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section className="relative py-12 md:py-16 bg-[#FAFAFA] overflow-hidden">

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

        <motion.div
          animate={{
            x: [0, 80, 0],
            y: [0, 50, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-[-10%] left-[-5%] w-[500px] h-[500px] bg-[#6357D9]/10 rounded-full blur-[100px]"
        />

        <motion.div
          animate={{
            x: [0, -100, 0],
            y: [0, -60, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-[30%] right-[-10%] w-[600px] h-[600px] bg-indigo-500/10 rounded-full blur-[120px]"
        />

        <motion.div
          animate={{
            x: [0, 40, -40, 0],
            y: [0, 30, 0],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-[-10%] left-[30%] w-[400px] h-[400px] bg-purple-500/10 rounded-full blur-[100px]"
        />
      </div>

      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent opacity-60" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16 md:mb-20"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#6357D9]/15 shadow-sm text-[11px] font-bold tracking-[0.2em] uppercase text-[#6357D9] mb-6 backdrop-blur-sm">
            Platform Features
          </span>

          <h2 className="font-display text-[36px] md:text-[48px] lg:text-[52px] font-bold leading-[1.1] tracking-[-0.02em] text-gray-900 mb-6 text-balance">
            Everything Your Agency Needs. <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6357D9] to-indigo-500">
              One Platform.
            </span>
          </h2>

          <p className="text-lg text-gray-500 leading-relaxed max-w-2xl mx-auto">
            Streamline your recruitment process from initial screening to final placement with our comprehensive suite of intelligent tools.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature, i) => {
            const isFeatured = i === 0;

            return (
              <motion.div
                key={feature.title}
                variants={itemVariants}
                className={`group relative overflow-hidden rounded-[2rem] bg-white/80 backdrop-blur-md border border-gray-200/70 p-8 shadow-sm hover:shadow-lg hover:border-[#6357D9]/30 transition-all duration-300 ${
                  isFeatured ? "md:col-span-2 lg:col-span-2 bg-gradient-to-br from-white/90 to-[#6357D9]/[0.03]" : "col-span-1"
                }`}
              >
                <div className={`relative z-10 flex h-full ${isFeatured ? "flex-col md:flex-row gap-8 items-start md:items-center" : "flex-col"}`}>

                  <div className={`shrink-0 flex items-center justify-center text-[#6357D9] rounded-2xl transition-transform duration-300 group-hover:scale-110 ${
                    isFeatured
                      ? "w-16 h-16 bg-[#6357D9]/10 border border-[#6357D9]/20"
                      : "w-12 h-12 bg-white border border-gray-100 shadow-sm mb-6"
                  }`}>
                    {feature.icon}
                  </div>

                  <div>
                    <h3 className={`font-bold text-gray-900 tracking-tight group-hover:text-[#6357D9] transition-colors duration-300 ${
                      isFeatured ? "text-2xl mb-3" : "text-xl mb-3"
                    }`}>
                      {feature.title}
                    </h3>
                    <p className={`text-gray-500 leading-relaxed ${
                      isFeatured ? "text-[16px] max-w-xl" : "text-[15px]"
                    }`}>
                      {feature.description}
                    </p>
                  </div>

                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
