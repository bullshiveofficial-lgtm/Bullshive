"use client";

import { ReactNode } from "react";
import PageHero from "./PageHero";
import TopNavBar from "./TopNavBar";
import Footer from "./Footer";
import { useEffect } from "react";
import gsap from "gsap";

interface LegalLayoutProps {
  title: string;
  children: ReactNode;
  lastUpdated: string;
}

export default function LegalLayout({ title, children, lastUpdated }: LegalLayoutProps) {
  useEffect(() => {
    // Reveal any sections that might be hidden by generic flash-fix classes
    gsap.set('.footer', { opacity: 1, visibility: 'visible' });
  }, []);

  return (
    <div className="bg-[#0A0A0A] min-h-screen text-[#A1A1AA] relative overflow-hidden">
      <TopNavBar />
      <PageHero 
        title={title} 
        kicker="DOC / COMPLIANCE"
        subtitle={`REVISION SEQUENCE: ${lastUpdated}`} 
      />
      
      <section className="pb-24 pt-0 px-6 md:px-12 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="glass-tier-1 p-6 md:p-12 relative overflow-hidden transition-all duration-500">
            <div className="legal-content space-y-8 leading-relaxed text-sm md:text-base font-light">
              {children}
            </div>
            
            <div className="mt-16 pt-8 border-t border-white/5 flex items-center justify-between">
              <span className="text-[9px] font-black text-white/20 uppercase tracking-[0.2em]">
                BULLSHIVE SECURE COMPLIANCE INFRASTRUCTURE
              </span>
              <div className="w-1.5 h-1.5 rounded-full bg-red-600 animate-pulse" />
            </div>
          </div>
        </div>
      </section>

      <Footer />

      <style jsx global>{`
        .legal-content h2 {
          color: white;
          font-size: 1.5rem;
          font-weight: 800;
          letter-spacing: -0.03em;
          margin-top: 64px;
          margin-bottom: 24px;
          display: flex;
          align-items: center;
          gap: 16px;
          text-transform: uppercase;
        }
        .legal-content h2::before {
          content: "";
          display: inline-block;
          width: 12px;
          height: 12px;
          border: 1px solid #EF4444;
          background: transparent;
        }
        .legal-content p {
          margin-bottom: 20px;
          color: #A1A1AA;
        }
        .legal-content ul {
          list-style-type: none;
          padding-left: 0;
          margin-bottom: 24px;
        }
        .legal-content li {
          margin-bottom: 12px;
          position: relative;
          padding-left: 20px;
          color: #A1A1AA;
        }
        .legal-content li::before {
          content: "—";
          position: absolute;
          left: 0;
          color: #EF4444;
          font-weight: bold;
          opacity: 0.5;
        }
        .legal-content strong {
          color: white;
          font-weight: 700;
        }
      `}</style>
    </div>
  );
}
