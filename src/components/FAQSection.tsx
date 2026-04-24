"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  React.useEffect(() => {
    const checkMobile = () => {
      const isMobile = window.innerWidth < 768;
      if (isMobile) {
        setOpenIndex(0);
      }
    };
    
    checkMobile();
    // Re-check on resize just in case
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const faqs = [
    {
      q: "Is this academy suitable for beginners?",
      a: "Yes. Our curricula are designed to transition operators from baseline fundamentals to advanced institutional liquidity logic."
    },
    {
      q: "What markets do you cover?",
      a: "We specialize in Forex, Crypto, and Options markets with a focus on high-conviction algorithmic setups."
    },
    {
      q: "Is there a community for students?",
      a: "Yes, all Academy members get lifetime access to our private Discord terminal for real-time market discussion."
    },
    {
      q: "Do you provide trading signals?",
      a: "No. We focus on building independent decision-making capacity. We build operators, not followers."
    },
    {
      q: "What is the duration of the Wealth Accelerator Program?",
      a: "The core curriculum is 12 modules, designed to be completed in 4-6 weeks of intensive study and practice."
    },
    {
      q: "Do I get direct access to mentors?",
      a: "Yes. We host weekly live strategy sessions and maintain a dedicated support desk for all members."
    },
    {
      q: "What capital is required to start?",
      a: "We focus on skill first. Once proficient, we guide you through professional prop firm evaluation protocols."
    },
    {
      q: "Are the strategies still effective in current markets?",
      a: "Yes. Our frameworks are based on underlying market mechanics which are invariant to retail noise."
    },
    {
      q: "Is there a certification upon completion?",
      a: "Yes. We issue institutional credentials to operators who successfully complete our final assessment protocols."
    },
    {
      q: "How do I enroll in the next cohort?",
      a: "Click 'Join Academy' or use the contact form below to start your onboarding process."
    }
  ];

  return (
    <section id="faq" className="faq relative">
      <div className="section-container">
        <div className="flex flex-col lg:flex-row gap-20">
          {/* Left Column - Sticky */}
          <div className="lg:w-[30%]">
            <div className="lg:sticky lg:top-32 space-y-6">
              <motion.span 
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="section-kicker"
              >
                06 / TACTICAL SUPPORT
              </motion.span>
              <h2 className="text-white text-3xl md:text-4xl font-bold tracking-tight">
                FAQ / <br /> TACTICAL SUPPORT
              </h2>
              <p className="text-[#A1A1AA] font-light leading-relaxed">
                Get instant answers from trading coaches and the Bullshive technical team.
              </p>
              <div className="w-20 h-[1px] bg-red-600/30" />
            </div>
          </div>

          {/* Right Column - Accordion */}
          <div className="lg:w-[70%] max-w-2xl">
            <div className="flex flex-col gap-3">
              {faqs.map((faq, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className={`glass-tier-1 overflow-hidden transition-all duration-300 ${openIndex === i ? 'border-white/30' : 'border-white/10'}`}
                >
                  <button
                    onClick={() => setOpenIndex(openIndex === i ? null : i)}
                    className="w-full px-5 py-5 flex items-center justify-between text-left transition-colors group"
                  >
                    <span className={`text-base font-semibold tracking-tight pr-5 transition-colors duration-300 ${openIndex === i ? 'text-white' : 'text-[#A1A1AA]'}`}>
                      {faq.q}
                    </span>
                    <div className={`w-7 h-7 rounded-full border flex items-center justify-center transition-all duration-500 shrink-0 ${openIndex === i ? 'border-red-600 bg-red-600 text-white rotate-45' : 'border-white/10 text-white/40'}`}>
                      <span className="text-lg font-light">+</span>
                    </div>
                  </button>
                  
                  <AnimatePresence>
                    {openIndex === i && (
                      <motion.div 
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                      >
                        <div className="px-5 pb-5 text-[#A1A1AA] leading-relaxed text-xs font-light">
                          <div className="h-px bg-white/5 mb-4 w-10" />
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
