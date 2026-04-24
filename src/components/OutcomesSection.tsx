"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import CertificateModal from "./CertificateModal";

export default function OutcomesSection() {
  const [selectedCert, setSelectedCert] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const sliderRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | gsap.core.Tween | null>(null);

  const handleOpenCert = (cert: string) => {
    setSelectedCert(cert);
    setIsModalOpen(true);
  };

  const handleCloseCert = () => {
    setIsModalOpen(false);
  };

  useEffect(() => {
    if (!sliderRef.current) return;
    
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    const cards = Array.from(sliderRef.current.children) as HTMLElement[];
    if (cards.length === 0) return;

    const updateMarquee = () => {
      if (tlRef.current) tlRef.current.kill();
      if (!sliderRef.current) return;
      
      const cardWidth = cards[0].getBoundingClientRect().width;
      const gap = 24; // gap-6
      const totalWidth = (cardWidth + gap) * testimonials.length;
      
      // Reset position
      gsap.set(sliderRef.current, { x: 0 });
      
      // Continuous linear scroll
      tlRef.current = gsap.to(sliderRef.current, {
        x: -totalWidth,
        duration: 38,
        ease: "none",
        repeat: -1,
        paused: false
      });
    };

    updateMarquee();
    window.addEventListener('resize', updateMarquee);

    return () => {
      tlRef.current?.kill();
      window.removeEventListener('resize', updateMarquee);
    };
  }, []);

  const handleMouseEnter = () => {
    if (tlRef.current) {
      gsap.killTweensOf(tlRef.current);
      gsap.to(tlRef.current, { timeScale: 0, duration: 0.5, ease: "power2.out" });
    }
  };
  
  const handleMouseLeave = () => {
    if (tlRef.current) {
      gsap.to(tlRef.current, { timeScale: 1, duration: 0.8, ease: "power2.in" });
    }
  };
  
  // Mobile tap pause
  const handleTouchStart = () => {
    tlRef.current?.pause();
  };
  const handleTouchEnd = () => {
    gsap.delayedCall(2, () => tlRef.current?.play());
  };

  const testimonials = [
    {
      name: "Adarsh Jaiswal",
      quote: "Price Action and Smart Money Concepts explained on live charts. The discipline and risk management focus is what separates professionals from gamblers. Real practical knowledge—highly recommended for serious traders."
    },
    {
      name: "INFO STAR",
      quote: "Best institute for Indian & Forex markets. You learn how to trade like a big player—Price Action & Option Selling explained in an easy way. Finally, institutional frameworks made simple."
    },
    {
      name: "Ranjeet Prajapati",
      quote: "Deepak Sir made my trading journey smooth with constant support. His guidance was the turning point that made my journey profitable."
    },
    {
      name: "Anil Gupta",
      quote: "Perfect for beginners and advanced traders. Breaks down Price Action, Option Strategies, and Risk Management into executable frameworks. Practical learning beats theory every time."
    },
    {
      name: "Dev Barik",
      quote: "Great place to learn and trade. Deepak Sir is incredibly helpful—answers doubts immediately. The supportive environment makes all the difference."
    },
    {
      name: "Sanjay Kumar",
      quote: "Best trading institute in Delhi NCR. A must for anyone serious about professional trading."
    }
  ];

  const certificates = [
    "/assets/certificates/cert-1.webp",
    "/assets/certificates/cert-2.webp",
    "/assets/certificates/cert-3.webp",
    "/assets/certificates/cert-4.webp",
    "/assets/certificates/cert-5.webp",
    "/assets/certificates/cert-6.webp",
    "/assets/certificates/cert-7.webp",
  ];

  return (
    <>
      <section 
        id="outcomes" 
        className="testimonials relative overflow-visible"
        role="region"
        aria-label="Student Testimonials"
      >
        <div className="section-container">
          <div className="mb-24 space-y-6">
            <motion.span 
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="section-kicker"
            >
              05 / PROVEN RESULTS
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="section-title text-5xl md:text-6xl"
            >
              Institutional <span className="text-[#EF4444]">Excellence.</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="section-subtext"
            >
              Verified performance metrics and certified transformations from our global trading community.
            </motion.p>
          </div>

          <div className="space-y-32">
            {/* Reviews Slider */}
            <div 
              ref={containerRef}
              className="w-full overflow-hidden mask-edges-horizontal pb-12"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <div ref={sliderRef} className="flex gap-6 w-max will-change-transform">
                {[...testimonials, ...testimonials, ...testimonials].map((t, i) => (
                  <div
                    key={i}
                    className="w-[calc(100vw-48px)] md:w-[440px] shrink-0 glass-tier-1 p-7 flex flex-col gap-4 group hover:scale-[1.02] hover:border-white/20 transition-all duration-500 cursor-default"
                  >
                    {/* Star Rating */}
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, iStar) => (
                        <svg key={iStar} className="w-3.5 h-3.5 text-[#E9C46A]" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>

                    {/* Testimonial Text */}
                    <p 
                      onMouseEnter={handleMouseEnter}
                      onMouseLeave={handleMouseLeave}
                      className="text-[14px] md:text-[15px] text-white/90 leading-[1.6] font-normal italic"
                    >
                      &ldquo;{t.quote}&rdquo;
                    </p>
                    
                    {/* Name */}
                    <div className="mt-auto">
                      <h4 className="text-[13px] font-bold text-[#E9C46A] tracking-wider uppercase">— {t.name}</h4>
                    </div>
                  </div>
                ))}
              </div>
            </div>


            {/* Certificates Gallery */}
            <div className="space-y-8">
              <h3 className="text-2xl font-bold text-white tracking-tight">OFFICIAL CERTIFICATIONS</h3>
              <div className="flex flex-wrap gap-4 text-white">
                {certificates.map((cert, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, margin: "-10%" }}
                    transition={{ delay: i * 0.05, duration: 0.4 }}
                    onClick={() => handleOpenCert(cert)}
                    className="relative group cursor-pointer"
                  >
                    <div className="w-[160px] h-[120px] rounded-lg border border-white/10 overflow-hidden transition-all duration-300 group-hover:scale-105 group-hover:border-white/30 relative shadow-lg">
                      <img 
                        src={cert} 
                        alt={`Certificate ${i + 1}`} 
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                      />
                      <div className="absolute inset-0 bg-black/40 group-hover:bg-[#EF4444]/10 transition-colors duration-300 flex items-center justify-center">
                         <span className="text-[9px] font-black text-white opacity-0 group-hover:opacity-100 transition-opacity uppercase tracking-widest bg-black/60 px-3 py-1.5 rounded-sm border border-white/10 backdrop-blur-sm">VIEW</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <CertificateModal 
        isOpen={isModalOpen} 
        onClose={handleCloseCert} 
        imageUrl={selectedCert} 
      />
    </>
  );
}
