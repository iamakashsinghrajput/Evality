"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function CTA() {
  return (
    <section className="relative px-4 sm:px-6 lg:px-8 py-12 md:py-16">
      <div className="max-w-6xl mx-auto relative rounded-[2.5rem] overflow-hidden bg-gray-950 shadow-xl">
        <div className="relative z-10 flex flex-col lg:flex-row items-center">

          <div className="relative w-full lg:w-[45%] flex items-center justify-center py-12 lg:py-0 lg:min-h-[480px]">
            <div className="relative w-[280px] h-[280px] md:w-[340px] md:h-[340px]">
              <video
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover rounded-full"
              >
                <source src="/clock.webm" type="video/webm" />
                <source src="/clock.mp4" type="video/mp4" />
              </video>
              <div className="absolute inset-0 rounded-full shadow-[0_0_80px_20px_rgba(99,87,217,0.15)]" />
            </div>
          </div>

          <div className="flex-1 px-8 pb-14 lg:py-16 lg:pr-14 lg:pl-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <p className="text-[13px] font-semibold text-[#8A81E6] uppercase tracking-wider mb-4">
                Time is ticking
              </p>

              <h2 className="font-display text-[32px] md:text-[42px] lg:text-[48px] font-bold leading-[1.1] tracking-[-0.02em] text-white mb-5">
                Every minute spent screening manually is a minute lost.
              </h2>

              <p className="text-[15px] md:text-[17px] text-gray-400 leading-relaxed mb-8 max-w-lg">
                Your competitors are already using AI to pre-screen candidates, score resumes, and fill roles faster. Stop falling behind&mdash;automate your agency with Evality.
              </p>

              <div className="flex flex-col sm:flex-row items-start gap-3">
                <a
                  href="#demo"
                  className="group inline-flex items-center justify-center gap-2 px-7 py-3 text-[15px] font-semibold text-white rounded-full transition-all shadow-[0_4px_14px_rgba(99,87,217,0.3)] hover:shadow-[0_6px_20px_rgba(99,87,217,0.4)]"
                  style={{ background: "linear-gradient(135deg, #7B6FE0, #6357D9, #4A3FC0)" }}
                >
                  Get Started
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </a>
                <a
                  href="#demo"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3 text-[15px] font-semibold text-gray-300 border border-gray-700 rounded-full hover:border-gray-500 hover:text-white transition-all"
                >
                  Book a Demo
                </a>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
