"use client";

import React from "react";
import { motion } from "framer-motion";

export default function AboutSection() {
  const priorities = [
    {
      title: "Structured Learning",
      desc: "Institutional curricula transitioned from market basics to advanced liquidity logic."
    },
    {
      title: "Skill Development",
      desc: "Practical frameworks designed for independent market navigation and confidence."
    },
    {

      title: "Real Understanding",
      desc: "Deep-dive into professional risk protocols and disciplined execution strategies."
    }
  ];

  return (
    <section id="about" className="about-section relative">
      <div className="section-container">
        <div className="mb-20 space-y-6">
          <motion.span
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-15% 0px -15% 0px" }}
            className="section-kicker"
          >
            01 / WHO WE ARE
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-15% 0px -15% 0px" }}
            transition={{ delay: 0.1, duration: 0.6, ease: "easeOut" }}
            className="section-title text-5xl md:text-6xl"
          >
            Bullshive is the <br />
            new standard
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-15% 0px -15% 0px" }}
            transition={{ delay: 0.2, duration: 0.6, ease: "easeOut" }}
            className="section-subtext"
          >
            We are recalibrating the trajectory for institutional-grade trading performance through cosmic precision and algorithmic propulsion.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {priorities.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-15% 0px -15% 0px" }}
              transition={{ delay: i * 0.15, duration: 0.6, ease: "easeOut" }}
              className="glass-tier-1 p-6 flex flex-col group hover:border-white/30 transition-all duration-300"
            >
              <span className="text-[9px] font-black tracking-widest text-[#EF4444] mb-4">
                PROTO {String(i + 1).padStart(2, "0")}
              </span>
              <h4 className="text-base text-white font-bold mb-3 tracking-tight">
                {item.title}
              </h4>
              <p className="text-[#A1A1AA] leading-relaxed font-light text-xs flex-grow">
                {item.desc}
              </p>
              <div className="w-6 h-[1px] bg-red-600/40 mt-6 group-hover:w-full transition-all duration-500" />
            </motion.div>
          ))}
        </div>

        {/* CEO Quote Block */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15% 0px -15% 0px" }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="mt-16 p-6 md:p-10 glass-tier-1 border-l-4 border-l-red-600 rounded-2xl relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
            <svg width="60" height="60" viewBox="0 0 100 100" fill="white">
              <path d="M20 40 L80 40 L80 45 L20 45 Z M20 55 L80 55 L80 60 L20 60 Z" />
            </svg>
          </div>
          <p className="text-lg md:text-2xl text-white leading-relaxed font-medium text-center relative z-10">
            &ldquo;<span className="text-[#EF4444]">Bullshive</span> is founded on over 5 years of hands-on expertise in options, forex, and crypto trading. We specialize in algorithmic trading and data-driven strategies, where trading is systematic, disciplined, and backed by logic not emotions&rdquo;
          </p>
        </motion.div>
      </div>
    </section>
  );
}
