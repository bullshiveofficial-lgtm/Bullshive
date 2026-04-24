"use client";

import TopNavBar from "@/components/TopNavBar";
import HeroSection from "@/components/HeroSection";
import WhyUsSection from "@/components/WhyUsSection";
import CoursesSection from "@/components/CoursesSection";
import MentorsSection from "@/components/MentorsSection";
import OutcomesSection from "@/components/OutcomesSection";
import AboutSection from "@/components/AboutSection";
import FAQSection from "@/components/FAQSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import StatsSection from "@/components/StatsSection";
import SectionDivider from "@/components/SectionDivider";
import gsap from "gsap";
import { useLayoutEffect } from "react";


export default function Home() {
  useLayoutEffect(() => {
    // Technical Polish: Only set initial states if elements exist
    const sections = ['.hero-section-content', '.testimonials', '.faq', '.footer-section', '.why-us', '.mentors', '.about-section', '.courses-section', '.stats-section', '.contact-section'];
    gsap.set(sections.filter(s => document.querySelector(s)), {
      opacity: 0,
      visibility: 'hidden'
    });
  }, []);

  return (
    <main className="min-h-screen">
      {/* Navbar always on top — z-[30] via #main-nav in globals */}
      <TopNavBar />

      {/*
        HeroSection renders:
          1. A fixed <div id="hero-canvas"> — the cinematic scene
          2. A normal-flow scroll spacer that "consumes" the scroll tunnel
        Everything after this sits BELOW the spacer in normal flow.
      */}
      <HeroSection />

      {/*
        ── CONTENT LAYER ────────────────────────────────────────────────────
        This wrapper slides over the dimmed hero at z-index: 20.
        bg-[#0A0A0A] is opaque so it fully covers the dimmed hero behind it.
      */}
      <div
        id="page-content"
        className="relative z-20 bg-[#0A0A0A] will-change-transform"
        style={{ 
          boxShadow: "0 -10px 40px rgba(0,0,0,0.6)",
          transform: "translateY(100vh)"
        }}
      >
        {/* WHO WE ARE — the first section that "slides over" the hero */}
        <AboutSection />

        {/* ── Signature diagonal stripe dividers ONLY between major sections ── */}
        <SectionDivider bold />

        <WhyUsSection />
        <CoursesSection />

        <SectionDivider bold />

        <MentorsSection />
        <OutcomesSection />

        <SectionDivider bold />

        <FAQSection />
        <StatsSection />

        <SectionDivider bold />

        <ContactSection />
        <Footer />
      </div>
    </main>
  );
}
