"use client";

import React from "react";
import { motion } from "framer-motion";

export default function WhyUsSection() {
  const edges = [
    {
      title: "500+ STUDENTS",
      desc: "Educated operators now navigating global markets with institutional precision.",
      icon: "👥"
    },
    {
      title: "STRUCTURED LEARNING",
      desc: "A surgical roadmap designed to bridge the gap between retail noise and professional execution.",
      icon: "📋"
    },
    {
      title: "SKILL-BASED TRAINING",
      desc: "Practical frameworks focusing on independent decision-making capacity and confidence.",
      icon: "🎯"
    },
    {
      title: "PROVEN STRATEGIES",
      desc: "Frameworks tested in live environments to ensure tactical accuracy in all conditions.",
      icon: "⚡"
    },
    {
      title: "RISK MANAGEMENT",
      desc: "Deep-dive into professional risk protocols and disciplined capital preservation.",
      icon: "🛡️"
    },
    {
      title: "BEGINNER FRIENDLY",
      desc: "Curricula that transitions from baseline fundamentals to advanced liquidity logic.",
      icon: "🌱"
    },
    {
      title: "CONTINUOUS SUPPORT",
      desc: "Direct access to market experts and a dedicated support desk for Academy members.",
      icon: "🎧"
    }
  ];

  return (
    <section id="why-us" className="why-us relative">
      <div className="section-container">
        <div className="mb-24 space-y-6">
          <motion.span
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="section-kicker"
          >
            02 / THE EDGE
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="section-title text-5xl md:text-6xl"
          >
            Why Choose <span className="text-[#EF4444]">Bullshive.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="section-subtext"
          >
            The new standard in institutional-grade trading education and tactical market execution.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {edges.map((edge, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className={`glass-tier-1 p-5 flex flex-col gap-5 group hover:border-white/30 transition-all duration-300 overflow-hidden max-h-48 ${i === 0 ? "lg:col-span-2" : ""}`}
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 flex items-center justify-center text-xl glass-tier-2 rounded-xl group-hover:scale-110 group-hover:bg-red-600/10 transition-all duration-300 shrink-0">
                  {edge.icon}
                </div>
                <h4 className="text-base font-semibold text-white tracking-tight uppercase">
                  {edge.title}
                </h4>
              </div>

              <p className="text-[#A1A1AA] leading-relaxed font-light text-xs line-clamp-3">
                {edge.desc}
              </p>

              <div className="mt-auto pt-4 border-t border-white/5 flex items-center justify-between">
                <span className="text-[9px] font-black text-white/20 uppercase tracking-[0.2em]">
                  OPERATIONAL LOGIC {String(i + 1).padStart(2, "0")}
                </span>
                <div className="w-1 h-1 rounded-full bg-red-600 group-hover:scale-150 transition-transform duration-300" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
