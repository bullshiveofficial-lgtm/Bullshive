"use client";

import React, { useRef, useState, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  // ── Refs ─────────────────────────────────────────────────────────────────
  const spacerRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);

  const hintRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLImageElement>(null);
  const subheadingRef = useRef<HTMLParagraphElement>(null);
  const subtitleRef = useRef<HTMLHeadingElement>(null);
  const btn1Ref = useRef<HTMLAnchorElement>(null);
  const btn2Ref = useRef<HTMLAnchorElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  // Dynamic spacer height based on 300vh
  const [spacerH, setSpacerH] = useState(3000);

  useEffect(() => {
    const updateHeight = () => setSpacerH(window.innerHeight * 3);
    updateHeight();
    window.addEventListener("resize", updateHeight);

    // Technical Polish: Refresh on load
    const handleLoad = () => {
      ScrollTrigger.refresh();
    };
    window.addEventListener("load", handleLoad);

    return () => {
      window.removeEventListener("resize", updateHeight);
      window.removeEventListener("load", handleLoad);
    };
  }, []);

  useGSAP(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = window.innerWidth < 576;

    if (reducedMotion) {
      // Instant end-state reveal
      gsap.set(heroRef.current, { opacity: 1 });
      gsap.set(hintRef.current, { opacity: 0 });
      gsap.set(headingRef.current, { opacity: 0 });
      gsap.set(logoRef.current, { opacity: 1, scale: isMobile ? 1.0 : 1.3 });
      gsap.set(subheadingRef.current, { opacity: 0.7, y: 0 });
      gsap.set(subtitleRef.current, { opacity: 1, y: 0 });
      gsap.set(btn1Ref.current, { opacity: 1, y: 0 });
      gsap.set(btn2Ref.current, { opacity: 1, y: 0 });
      gsap.set("#main-nav", { opacity: 1 });

      // Reveal everything hidden by flash fix
      const sections = ['.hero-section-content', '.testimonials', '.faq', '.footer-section', '.about-section', '.why-us', '.mentors', '.courses-section', '.stats-section', '.contact-section'];
      gsap.set(sections.filter(s => document.querySelector(s)), {
        opacity: 1,
        visibility: 'visible'
      });

      return;
    }

    // ── Initial states ──────────────────────────────────────────────────────
    gsap.set(hintRef.current, { opacity: 0.3 });
    gsap.set("#main-nav", { opacity: 0 });
    gsap.set(headingRef.current, { opacity: 1, y: 0 }); // Start visible for Phase 1
    gsap.set(logoRef.current, { opacity: 0, scale: 0.5 });
    gsap.set(subheadingRef.current, { opacity: 0, y: 10 });
    gsap.set(subtitleRef.current, { opacity: 0, y: 20 });
    gsap.set(btn1Ref.current, { opacity: 0, y: 20 });
    gsap.set(btn2Ref.current, { opacity: 0, y: 20 });

    // Position below hero
    gsap.set("#page-content", { y: "100vh" });

    // GSAP Timeline mapping 300vh evenly into 100 duration units
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: spacerRef.current,
        start: "top top",
        end: () => `+=${window.innerHeight * 3}`,
        scrub: 1,
        invalidateOnRefresh: true,
        onLeave: () => {
          gsap.set("#main-nav", { opacity: 1 });
          gsap.set("#hero-canvas", { zIndex: 1, pointerEvents: "none" });
          // Reveal other sections when hero exits
          const sections = ['.about-section', '.testimonials', '.faq', '.footer-section', '.why-us', '.mentors', '.courses-section', '.stats-section', '.contact-section'];
          gsap.set(sections.filter(s => document.querySelector(s)), {
            opacity: 1,
            visibility: 'visible'
          });
        },
        onEnterBack: () => {
          gsap.set("#hero-canvas", { zIndex: 10, pointerEvents: "auto" });
        }
      },
    });

    // Phase 1 (Heading): 0–30% of scroll
    // "TRADING MASTERY STARTS HERE" opacity: 1 → 0
    tl.to(headingRef.current, { opacity: 0, duration: 30, ease: "power1.inOut" }, 0);
    tl.to(hintRef.current, { opacity: 0, duration: 20, ease: "none" }, 0);

    // Phase 2 (The Void): 30–40% of scroll
    // Pure black screen (all elements opacity 0)
    // No animations here, just empty space in the timeline.

    // Phase 3 (Logo Pop): 40–80% of scroll
    // Bullshive logo: opacity 0 → 1, scale 0.5 → 1.15
    tl.to(".hero-section-content", { opacity: 1, visibility: 'visible', duration: 1 }, 40);
    tl.to(logoRef.current, { opacity: 1, scale: 1.15, duration: 30, ease: "back.out(1.2)" }, 40);
    tl.to(subheadingRef.current, { opacity: 0.7, y: 0, duration: 25, ease: "power2.out" }, 45); // Fade in slightly after logo
    tl.to("#main-nav", { opacity: 1, duration: 40, ease: "power2.inOut" }, 40);

    // Phase 4 (Content Assembly): 55–100% of scroll
    // Subtitle & Buttons
    tl.to(subtitleRef.current, { opacity: 1, y: 0, duration: 25, ease: "power2.out" }, 55);
    tl.to(btn1Ref.current, { opacity: 1, y: 0, duration: 20, ease: "power2.out" }, 60);
    tl.to(btn2Ref.current, { opacity: 1, y: 0, duration: 20, ease: "power2.out" }, 65);

    // Page content slide in - Adjust timing to prevent black gap
    // Use duration 35 so it starts at 65 and ends exactly at 100
    tl.to("#page-content", { y: 0, duration: 35, ease: "none" }, 65);

    // Reveal all sections AT THE SAME TIME they start sliding up
    const revealSections = ['.about-section', '.why-us', '.mentors', '.courses-section', '.testimonials', '.faq', '.stats-section', '.contact-section', '.footer-section'];
    tl.to(revealSections.filter(s => document.querySelector(s)), {
      opacity: 1,
      visibility: 'visible',
      duration: 1
    }, 65);

    return () => { };
  });


  return (
    <>
      {/* ── HERO CANVAS ────────────────────────────────────────────── */}
      <div
        ref={heroRef}
        id="hero-canvas"
        className="fixed inset-0 w-full h-screen bg-black z-10 overflow-hidden flex items-center justify-center font-sans pointer-events-none"
      >
        {/* Phase 1: Scroll Hint */}
        <div
          ref={hintRef}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
        >
          <span className="text-[10px] md:text-[11px] font-black tracking-[0.4em] text-white uppercase text-center whitespace-nowrap">
            SCROLL TO OPERATE
          </span>
          <div className="w-[1px] h-12 bg-white/50" />
        </div>

        {/* Phase 2: Heading */}
        <div ref={headingRef} className="absolute inset-0 flex items-center justify-center px-4 w-full">
          <h1 className="text-[1.8rem] sm:text-[2.5rem] md:text-[3.5rem] leading-tight md:leading-[56px] font-bold text-white uppercase text-center tracking-tight">
            TRADING MASTERY
            <br />
            <span style={{ WebkitTextStroke: "1px #EF4444", color: "black" }}>STARTS HERE</span>
          </h1>
        </div>

        {/* Phase 3 & 4: Logo & Content */}
        <div className="hero-section-content absolute inset-0 flex flex-col items-center justify-center px-4">
          <img
            ref={logoRef}
            src="/assets/Logo/Logo.png"
            alt="Bullshive Academy"
            className="w-auto h-[110px] md:h-[160px] mb-8"
          />

          <p
            ref={subheadingRef}
            className="text-[14px] md:text-[16px] text-white/70 font-light tracking-wide text-center max-w-sm md:max-w-md leading-relaxed"
          >
            From trading chaos to systematic profit. <br className="hidden md:block" />
            Your institutional playbook awaits.
          </p>

          <div className="mt-10 md:mt-12 flex flex-col sm:flex-row items-center justify-center gap-5 pointer-events-auto">
            <a
              ref={btn1Ref}
              href="#courses"
              className="btn-primary min-w-[210px] shadow-[0_0_20px_rgba(239,68,68,0.2)] hover:shadow-[0_0_30px_rgba(239,68,68,0.4)]"
              style={{ padding: "16px 44px", fontSize: "16px", textTransform: "uppercase" }}
            >
              ENROLL NOW
            </a>
            <a
              ref={btn2Ref}
              href="#courses"
              className="btn-secondary min-w-[210px] bg-transparent border border-white/30 text-white hover:bg-white hover:text-black transition-all duration-300"
              style={{ padding: "16px 44px", fontSize: "16px", textTransform: "uppercase" }}
            >
              VIEW CURRICULUM
            </a>
          </div>
        </div>
      </div>

      {/* ── SCROLL SPACER ──────────────────────────────────────────── */}
      <div
        ref={spacerRef}
        id="hero-spacer"
        style={{ height: `${spacerH}px` }}
        className="relative z-0 pointer-events-none bg-black"
        aria-hidden="true"
      />
    </>
  );
}
