"use client";

import React from "react";
import { motion } from "framer-motion";

export default function MentorsSection() {
  const mentors = [
    {
      name: "Deepak Kumar",
      role: "CEO & LEAD MENTOR",
      desc: "Trader and investor with over 5 years of experience in options, forex, and crypto markets, specializing in algorithmic trading and data-driven investment strategies.",
      image: "/assets/mentors/deepak-pic.jpeg"
    },
    {
      name: "Insha Khan",
      role: "DEDICATED TRADER",
      desc: "Specializing in forex with a deep focus on Price Action and Smart Money Concepts (SMC) to build disciplined trading mindsets and consistency.",
      image: "/assets/mentors/insha-pic.jpeg"
    },
    {
      name: "Abhishek Chaurasiya",
      role: "QUANTITATIVE ANALYST",
      desc: "Forex and crypto specialist focusing on practical, actionable strategies that help traders navigate markets with confidence and excellence.",
      image: "/assets/mentors/Abhishek-pic.jpeg"
    }
  ];

  return (
    <section id="mentors" className="mentors relative">
      <div className="section-container">
        <div className="mb-24 space-y-6">
          <motion.span 
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="section-kicker"
          >
            04 / EXPERT OPERATORS
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="section-title text-5xl md:text-6xl"
          >
            Meet The <span className="text-[#EF4444]">Experts.</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="section-subtext"
          >
            Learn directly from active market operators with verified institutional expertise and tactical precision.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mentors.map((mentor, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-tier-1 p-6 flex flex-col gap-5 group hover:border-white/30 max-w-[500px] mx-auto w-full transition-all duration-300"
            >
              <div className="h-56 w-full rounded-xl overflow-hidden border border-white/10 shrink-0">
                <img
                  src={mentor.image}
                  alt={mentor.name}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 scale-100 group-hover:scale-110"
                />
              </div>

              <div className="flex flex-col gap-4">
                <div className="space-y-1">
                  <span className="text-[9px] font-black tracking-widest text-red-500 uppercase">
                    {mentor.role}
                  </span>
                  <h3 className="text-base text-white font-bold tracking-tight uppercase">
                    {mentor.name}
                  </h3>
                </div>
                
                <p className="text-[#A1A1AA] leading-relaxed text-xs font-light line-clamp-3">
                  {mentor.desc}
                </p>

                <div className="pt-4 border-t border-white/5">
                  <a
                    href="#"
                    onClick={(e) => e.preventDefault()}
                    className="text-white hover:text-red-500 font-bold text-[9px] uppercase tracking-[0.3em] transition-colors duration-300 inline-flex items-center gap-3 group/link"
                  >
                    VIEW TRACK RECORD <span className="group-hover/link:translate-x-1 transition-transform duration-300">→</span>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
