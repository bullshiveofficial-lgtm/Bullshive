"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

export default function CoursesSection() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const courses = [
    {
      title: "Wealth Accelerator Program",
      desc: "Our flagship institutional-grade trading curriculum. Master the essential principles of market behavior, liquidity, and algorithmic setups with actionable precision.",
      shortDesc: "Master the essential principles of market behavior, liquidity, and algorithmic setups with actionable precision.",
      badge: "CORE",
      kicker: "FLAGSHIP PROGRAM",
      overview: [
        "Select Stocks Smartly Without Confusion",
        "Create a Strong Investment Strategy",
        "Identify Bottom & Sell at the Top",
        "Sector-Based Investing & Pick Winning Stocks"
      ]
    },
    {
      title: "Intensive Trading Program",
      desc: "A comprehensive deep-dive into professional trading. From market fundamentals to advanced technical analysis and live execution strategies.",
      shortDesc: "A complete professional trading roadmap. Covers everything from market basics to advanced F&O and Price Action strategies.",
      badge: "ADVANCED",
      kicker: "ELITE TRAINING",
      overview: [
        "Basics of Indian Stock Market",
        "Technical Analysis (basic to advance)",
        "Price Action (S/R, Trends, Candles)",
        "Futures & Options (F&O)",
        "Forex Trading Basics",
        "Risk Management & Position Sizing",
        "Trading Psychology",
        "Intraday & Swing Strategies",
        "Investment Basics & Portfolio Building",
        "Live Market Sessions",
        "Select Stocks Smartly Without Confusion",
        "Create a Strong Investment Strategy",
        "Identify Bottom & Sell at the Top",
        "Sector-Based Investing & Pick Winning Stocks"
      ]
    }
  ];

  return (
    <section id="courses" className="courses-section relative py-24 bg-[#000000]">
      <div className="section-container">
        <div className="mb-24 space-y-6">
          <motion.span
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="section-kicker"
          >
            03 / CURRICULUM
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="section-title text-5xl md:text-6xl"
          >
            Master The <span className="text-[#EF4444]">Terminal.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="section-subtext"
          >
            Surgical programs built for high-conviction traders ready to operate at an institutional level.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {courses.map((course, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="bg-[#0a0a0a] border border-[#333333] rounded-[12px] p-8 transition-all duration-300 relative group flex flex-col h-fit hover:border-white/20"
            >
              <div className="flex flex-col gap-3 relative z-10 mb-6">
                <span className="text-[0.75rem] font-semibold tracking-[1px] text-[#ff4444] uppercase leading-tight">
                  {course.kicker}
                </span>
                <h3 className="text-[1.5rem] text-white font-bold leading-tight tracking-[-0.5px]">
                  {course.title}
                </h3>
              </div>

              <div className="flex-grow">
                <p className="text-[#aaaaaa] text-[0.95rem] leading-[1.6] mb-4">
                  {expandedIndex === idx ? course.desc : course.shortDesc}
                </p>

                <button
                  onClick={() => setExpandedIndex(expandedIndex === idx ? null : idx)}
                  className="text-[#71717A] text-[10px] font-bold tracking-widest uppercase flex items-center gap-1 hover:text-red-500 transition-colors mb-6"
                >
                  {expandedIndex === idx ? "Hide Details" : "Read More Overview"}
                  <motion.span
                    animate={{ rotate: expandedIndex === idx ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="mt-0.5"
                  >
                    ↓
                  </motion.span>
                </button>

                <AnimatePresence>
                  {expandedIndex === idx && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: "easeInOut" }}
                      className="overflow-hidden mb-8"
                    >
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-3 pt-4 border-t border-white/5">
                        {course.overview.map((item, i) => (
                          <motion.div
                            key={i}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.05 }}
                            className="flex items-center gap-2 text-[12px] text-[#71717A]"
                          >
                            <span className="w-1 h-1 bg-red-600 rounded-full shrink-0" />
                            {item}
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Red Divider Accent */}
              <div className="w-[40px] h-[3px] bg-[#ff4444] rounded-[2px] mb-6 relative z-10" />

              <div className="relative z-10">
                <Link 
                  href="#contact" 
                  className="inline-flex items-center justify-center bg-[#ff4444] text-white px-[1.25rem] py-[0.6rem] rounded-[6px] text-[0.85rem] font-semibold tracking-[0.5px] uppercase transition-colors duration-300 hover:bg-[#ff2222] active:bg-[#cc0000]"
                >
                  ENROLL NOW
                </Link>
              </div>

              {/* Aesthetic subtle background marker */}
              <div className="absolute right-6 bottom-6 text-[80px] font-black text-white/[0.02] pointer-events-none leading-none select-none transition-colors duration-500 group-hover:text-[#ff4444]/[0.05]">
                {idx + 1}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

