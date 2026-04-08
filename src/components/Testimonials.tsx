"use client";

import type React from "react";
import { motion } from "framer-motion";
import { MessageSquare, ChevronRight } from "lucide-react";

// Minimal SVG components for the company badges to perfectly match the image
const Logos = {
  Google: () => (
    <svg viewBox="0 0 24 24" className="w-2.5 h-2.5" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
    </svg>
  ),
  Adobe: () => (
    <svg viewBox="0 0 24 24" className="w-2.5 h-2.5" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M14.6 1.8h8.8v20.4H14.6L14.6 1.8zM.6 1.8h8.8l-8.8 20.4V1.8zm9.5 7.1l3.3 8.3h-2.5l-.8-2.2h-3.6l4-6.1z" fill="#FF0000"/>
    </svg>
  ),
  Notion: () => (
    <svg viewBox="0 0 24 24" className="w-2.5 h-2.5" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M4.3 4h15.4v16H4.3V4z" fill="#000000"/>
      <path d="M16 16.5h-1.5l-4-6.5v6.5H9v-9h1.5l4 6.5v-6.5H16v9z" fill="#FFFFFF"/>
    </svg>
  ),
  Slack: () => (
    <svg viewBox="0 0 24 24" className="w-2.5 h-2.5" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M5.04 15.11a2.12 2.12 0 11-2.12-2.12h2.12v2.12zm1.06 0a2.12 2.12 0 114.24 0v5.3a2.12 2.12 0 11-4.24 0v-5.3z" fill="#E01E5A"/>
      <path d="M8.89 5.04a2.12 2.12 0 112.12-2.12v2.12H8.89zm0 1.06a2.12 2.12 0 110 4.24h-5.3a2.12 2.12 0 110-4.24h5.3z" fill="#36C5F0"/>
      <path d="M18.96 8.89a2.12 2.12 0 112.12 2.12h-2.12V8.89zm-1.06 0a2.12 2.12 0 11-4.24 0v-5.3a2.12 2.12 0 114.24 0v5.3z" fill="#2EB67D"/>
      <path d="M15.11 18.96a2.12 2.12 0 11-2.12 2.12v-2.12h2.12zm0-1.06a2.12 2.12 0 110-4.24h5.3a2.12 2.12 0 110 4.24h-5.3z" fill="#ECB22E"/>
    </svg>
  ),
};

type Testimonial = {
  quote: string;
  name: string;
  title: string;
  avatar: string;
  logo: keyof typeof Logos;
};

const row1: Testimonial[] = [
  {
    quote: "Switching to Evality was a game-changer for us. Their AI pre-screening streamlined our recruitment processes, saving us countless hours each month.",
    name: "William Ashford",
    title: "Product Manager, Google",
    avatar: "https://i.pravatar.cc/150?u=william",
    logo: "Google",
  },
  {
    quote: "The compliance and security features offered give us peace of mind knowing that our candidate data is thoroughly protected at every stage.",
    name: "Scarlett Palmer",
    title: "Marketing Director, Adobe",
    avatar: "https://i.pravatar.cc/150?u=scarlett",
    logo: "Adobe",
  },
  {
    quote: "The integration process with our existing ATS was completely seamless and we were up and running, shortlisting top talent in no time.",
    name: "Ruby Hayes",
    title: "IT Director, Mailchimp",
    avatar: "https://i.pravatar.cc/150?u=ruby",
    logo: "Google", // Fallback to google logo for visual consistency
  },
  {
    quote: "Smart resume scoring ranked 500 candidates against our JD in seconds. The domain analysis alone has saved us days of manual review work.",
    name: "James Stewart",
    title: "Recruiting Manager, Webflow",
    avatar: "https://i.pravatar.cc/150?u=james",
    logo: "Notion",
  },
];

const row2: Testimonial[] = [
  {
    quote: "The customer support has been outstanding. Whenever we have questions about the AI scoring, their team is quick to respond and incredibly helpful.",
    name: "Laila Smith",
    title: "Account Executive, Notion",
    avatar: "https://i.pravatar.cc/150?u=laila",
    logo: "Notion",
  },
  {
    quote: "We've seen a significant improvement in our candidate match quality and overall shortlisting speed since making the switch to this platform.",
    name: "Marlon Wright",
    title: "Product Manager, Slack",
    avatar: "https://i.pravatar.cc/150?u=marlon",
    logo: "Slack",
  },
  {
    quote: "I can't recommend Evality enough! Their AI voice solutions have made it easier to manage preliminary interviews, resulting in happier clients.",
    name: "Samuel Kingsley",
    title: "Financial Analyst, Squarespace",
    avatar: "https://i.pravatar.cc/150?u=samuel",
    logo: "Adobe",
  },
  {
    quote: "The Action Center gives us full visibility into every candidate's progress—sent to client, interviewing, offered, joined. Nothing falls through the cracks.",
    name: "Olivia Brown",
    title: "Data Analyst, Figma",
    avatar: "https://i.pravatar.cc/150?u=olivia",
    logo: "Google",
  },
];

function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  const Logo = Logos[testimonial.logo] || Logos.Google;

  return (
    <div className="w-[320px] md:w-[380px] shrink-0 bg-white border border-gray-200/80 rounded-2xl p-7 md:p-8 flex flex-col justify-between shadow-[0_4px_24px_rgba(0,0,0,0.02)] h-full">
      <p className="text-[15px] md:text-base text-gray-600 leading-relaxed mb-8 font-light">
        &quot;{testimonial.quote}&quot;
      </p>
      
      <div className="flex items-center justify-between mt-auto pt-2">
        <div>
          <h4 className="text-[15px] font-semibold text-gray-900 mb-0.5">
            {testimonial.name}
          </h4>
          <p className="text-[13px] text-gray-500">
            {testimonial.title}
          </p>
        </div>
        
        <div className="relative shrink-0">
          <img 
            src={testimonial.avatar} 
            alt={testimonial.name} 
            className="w-11 h-11 rounded-full object-cover bg-gray-100"
          />
          {/* Overlapping Company Badge */}
          <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-white border border-gray-100 rounded-full flex items-center justify-center shadow-sm">
            <Logo />
          </div>
        </div>
      </div>
    </div>
  );
}

// Reusable Infinite Marquee Row
function TestimonialRow({ items, direction = "left", speed = 40 }: { items: Testimonial[]; direction?: "left" | "right"; speed?: number }) {
  return (
    <div className="flex w-full overflow-hidden">
      <motion.div
        animate={{ x: direction === "left" ? ["0%", "-50%"] : ["-50%", "0%"] }}
        transition={{ duration: speed, repeat: Infinity, ease: "linear" }}
        className="flex gap-6 w-max px-3"
      >
        {/* We map the array twice to create the seamless infinite scroll effect */}
        {[...items, ...items].map((item, index) => (
          <TestimonialCard key={`${item.name}-${index}`} testimonial={item} />
        ))}
      </motion.div>
    </div>
  );
}

export default function App() {
  return (
    <section className="relative py-12 md:py-16 bg-white overflow-hidden font-sans">
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 md:mb-20 text-center">
        
        {/* Top Badge */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-gray-200 bg-white shadow-sm mb-6"
        >
          <MessageSquare className="w-3.5 h-3.5 text-gray-500" />
          <span className="text-xs font-medium text-gray-600">Testimonials</span>
        </motion.div>

        {/* Headings */}
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-[36px] md:text-[48px] lg:text-[52px] font-bold text-gray-900 tracking-tight mb-5"
        >
          What Our Clients Are Saying
        </motion.h2>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-[17px] md:text-[18px] text-gray-500 max-w-2xl mx-auto leading-relaxed"
        >
          We take pride in delivering exceptional solutions that deliver great results. 
          But don&apos;t just take our word for it.
        </motion.p>
      </div>

      {/* Marquee Section with Gradient Mask */}
      <div className="relative max-w-[1600px] mx-auto">
        {/* CSS Mask for fading out the left and right edges */}
        <div className="relative flex flex-col gap-6 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          
          <TestimonialRow items={row1} direction="left" speed={45} />
          <TestimonialRow items={row2} direction="right" speed={50} />
          
        </div>
      </div>

      {/* Bottom Button */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 }}
        className="flex justify-center mt-12 md:mt-16"
      >
        <button className="flex items-center gap-2 px-6 py-2.5 rounded-full border border-gray-200 bg-white hover:bg-gray-50 text-gray-700 text-sm font-medium transition-colors shadow-sm">
          See all Reviews
          <ChevronRight className="w-4 h-4 text-gray-400" />
        </button>
      </motion.div>

    </section>
  );
}