"use client";

import React from "react";
import { motion } from "framer-motion";

export default function StatsSection() {
  const stats = [
    {
      label: "TOTAL STUDENTS",
      value: "500+",
      desc: "Educated operators globally."
    },
    {
      label: "SUCCESS RATE",
      value: "95%",
      desc: "Qualification milestones."
    },
    {
      label: "PRIORITY SUPPORT",
      value: "24/7",
      desc: "Direct risk desk access."
    }
  ];

  return (
    <section className="stats-section bg-[#0A0A0A] border-t border-gray-800 py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
            >
              {/* Left-border hover stat card */}
              <div className="card-premium card-premium-hover flex flex-col items-start p-6 group h-full">
                {/* Stat value — styled as the premium highlight */}
                <span className="text-4xl md:text-5xl font-black text-[#EF4444] mb-2 tracking-tighter group-hover:scale-105 transition-transform duration-300 origin-left">
                  {stat.value}
                </span>
                {/* Red callout label */}
                <span className="red-callout mb-2 text-[10px] py-1">
                  {stat.label}
                </span>
                <span className="text-[#71717A] text-[10px] font-light mt-1">
                  {stat.desc}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
