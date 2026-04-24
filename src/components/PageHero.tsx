"use client";
import { motion } from "framer-motion";

interface PageHeroProps {
  title: string;
  subtitle?: string;
  kicker?: string;
}

export default function PageHero({ title, subtitle, kicker }: PageHeroProps) {
  return (
    <section className="relative pt-40 pb-10 overflow-hidden bg-[#0A0A0A]">
      {/* Subtle Glow Accent - Kept for depth but softened */}
      <div 
        className="absolute top-1/2 left-0 w-[600px] h-[600px] bg-red-600/5 blur-[120px] rounded-full -z-10 -translate-y-1/2 -translate-x-1/2" 
      />

      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative z-10"
        >
          {kicker && (
            <span className="section-kicker">
              {kicker}
            </span>
          )}
          
          <h1 className="section-title max-w-4xl">
            {title}
          </h1>

          {subtitle && (
            <p className="section-subtext">
              {subtitle}
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
}
