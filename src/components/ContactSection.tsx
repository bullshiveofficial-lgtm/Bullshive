"use client";

import React from "react";
import { motion } from "framer-motion";

export default function ContactSection() {
  return (
    <section id="contact" className="contact-section relative">
      <div className="section-container">
        <div className="mb-24 space-y-6">
          <motion.span 
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="section-kicker"
          >
            07 / CONTACT
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="section-title text-5xl md:text-6xl"
          >
            Open A <span className="text-[#EF4444]">Position.</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="section-subtext"
          >
            Ready to transition to institutional precision? Connect with our team to start your onboarding protocol.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Detail Cards */}
          <div className="lg:col-span-12 xl:col-span-5 flex flex-col gap-5">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-1 gap-5 w-full">
              {/* LOCATION */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
              >
                <div className="glass-tier-1 p-5 md:p-6 flex flex-col group hover:border-white/30 transition-all duration-300">
                  <div className="flex items-center gap-3 w-full mb-4">
                    <span className="text-xl">📍</span>
                    <span className="text-[12px] font-black tracking-[0.1em] text-[#71717A] uppercase">LOCATION</span>
                  </div>
                  <div className="flex justify-between items-end gap-4 overflow-hidden">
                    <div className="flex-1">
                      <div className="text-[16px] font-bold text-white mb-1">Bulls Hive</div>
                      <div className="text-[13px] text-[#A1A1AA] leading-relaxed">
                        Second Floor, Lotus Enclave<br />
                        12, Pitampura, New Delhi  Delhi 110034
                      </div>
                    </div>
                    
                    <a 
                      href="https://www.google.com/maps/search/?api=1&query=Bulls+Hive+Lotus+Enclave+Pitampura+New+Delhi" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex flex-col items-center gap-2 group/map shrink-0"
                    >
                      <div className="w-12 h-12 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center group-hover/map:bg-red-600/10 group-hover/map:border-red-600/30 transition-all overflow-hidden relative">
                         <div className="absolute inset-0 bg-[url('https://maps.googleapis.com/maps/api/staticmap?center=28.7041,77.1025&zoom=13&size=48x48&scale=2&maptype=roadmap&style=feature:all|element:all|saturation:-100|lightness:-20&key=AIzaSyA...')] bg-cover opacity-40 group-hover/map:opacity-60 transition-opacity" />
                         <span className="text-sm relative z-10">🌍</span>
                      </div>
                      <span className="text-[9px] font-bold text-[#E21E1E] uppercase tracking-tighter opacity-80 group-hover/map:opacity-100">OPEN MAP</span>
                    </a>
                  </div>
                </div>
              </motion.div>

              {/* DIRECT SUPPORT */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                <div className="glass-tier-1 p-5 md:p-6 flex flex-col group hover:border-white/30 transition-all duration-300">
                  <div className="flex items-center gap-3 w-full mb-4">
                    <span className="text-xl">📞</span>
                    <span className="text-[12px] font-black tracking-[0.1em] text-[#71717A] uppercase">DIRECT SUPPORT</span>
                  </div>
                  <div className="text-[18px] font-bold text-white mb-1">+91 8796981931</div>
                  <div className="text-[12px] text-[#71717A] uppercase tracking-wider">(WhatsApp preferred)</div>
                </div>
              </motion.div>

              {/* EMAIL INBOX */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
              >
                <div className="glass-tier-1 p-5 md:p-6 flex flex-col group hover:border-white/30 transition-all duration-300">
                  <div className="flex items-center gap-3 w-full mb-4">
                    <span className="text-xl">📧</span>
                    <span className="text-[12px] font-black tracking-[0.1em] text-[#71717A] uppercase">EMAIL INBOX</span>
                  </div>
                  <div className="flex flex-col gap-3">
                    <div>
                      <div className="text-[14px] text-white font-bold">info@bullshive.com</div>
                      <div className="text-[12px] text-[#71717A]">(Primary)</div>
                    </div>
                    <div>
                      <div className="text-[14px] text-white font-bold">bullshiveofficial@gmail.com</div>
                      <div className="text-[12px] text-[#71717A]">(Backup)</div>
                    </div>
                  </div>
                  <div className="mt-4 pt-4 border-t border-white/5">
                    <div className="text-[12px] text-[#71717A]">Response Time: 24–48 hours</div>
                  </div>
                </div>
              </motion.div>

            </div>
          </div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-12 xl:col-span-7"
          >
            <div className="glass-tier-1 p-6 md:p-10">
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[9px] font-black tracking-[0.4em] text-[#71717A] uppercase ml-1">FULL NAME</label>
                    <input 
                      type="text" 
                      placeholder="e.g. John Doe"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-3 text-sm text-white focus:outline-none focus:border-red-600 focus:bg-white/[0.08] transition-all placeholder:text-gray-600 font-medium"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[9px] font-black tracking-[0.4em] text-[#71717A] uppercase ml-1">EMAIL ADDRESS</label>
                    <input 
                      type="email" 
                      placeholder="name@company.com"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-3 text-sm text-white focus:outline-none focus:border-red-600 focus:bg-white/[0.08] transition-all placeholder:text-gray-600 font-medium"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[9px] font-black tracking-[0.4em] text-[#71717A] uppercase ml-1">INTERESTED PROGRAM</label>
                  <select className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-3 text-sm text-white focus:outline-none focus:border-red-600 focus:bg-white/[0.08] transition-all font-medium appearance-none cursor-pointer">
                    <option className="bg-[#0A0A0A]">Wealth Accelerator Program</option>
                    <option className="bg-[#0A0A0A]">Intensive Trading Program</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-[9px] font-black tracking-[0.4em] text-[#71717A] uppercase ml-1">TACTICAL BRIEF</label>
                  <textarea 
                    rows={4} 
                    placeholder="Tell us about your trading journey..."
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-3 text-sm text-white focus:outline-none focus:border-red-600 focus:bg-white/[0.08] transition-all placeholder:text-gray-600 font-medium resize-none"
                  />
                </div>

                <button 
                  className="btn-primary w-full py-4 text-[10px] font-black tracking-[0.5em] uppercase"
                >
                  TRANSMIT REQUEST
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
