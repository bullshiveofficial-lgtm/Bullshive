"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer-section w-full bg-[#0A0A0A] border-t border-white/5 pt-32 pb-12 px-6 md:px-12 relative z-20 overflow-hidden scroll-reveal">
      {/* Technical accent glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-red-600/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-10">
            <Link href="/" className="flex items-center gap-3 active:scale-95 transition-transform group">
              <img src="/assets/Logo/Logo 2.png" alt="Bullshive Logo" className="h-10 w-auto group-hover:drop-shadow-[0_0_15px_rgba(239,68,68,0.4)] transition-all" />
              <span className="text-2xl font-bold tracking-tighter text-white uppercase italic">
                BULLSHIVE
              </span>
            </Link>

            <p className="text-[#A1A1AA] max-w-sm leading-relaxed text-base font-light">
              The premier institutional-grade trading hub. We develop precision operators through mathematical rigor and tactical algorithmic execution.
            </p>

            <div className="space-y-6">
              <span className="text-[10px] font-black tracking-[0.4em] uppercase text-red-600">SOCIAL TERMINALS</span>
              <div className="flex gap-4">
                {[
                  { name: "IG", url: "https://www.instagram.com/bullshive.official/" },
                  { name: "FB", url: "https://www.facebook.com/profile.php?id=61587140291229" },
                  { name: "TG", url: "https://t.me/bullshivebydeepak" },
                  { name: "YT", url: "https://www.youtube.com/@bullshiveofficial" }
                ].map((social) => (
                  <motion.a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -4, borderColor: "rgba(255,255,255,0.3)", color: "#FFFFFF" }}
                    className="w-12 h-12 glass-tier-2 flex items-center justify-center transition-all text-[#A1A1AA] text-xs font-black shadow-xl rounded-xl"
                  >
                    {social.name}
                  </motion.a>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-10">
            <h4 className="text-[10px] font-black tracking-[0.4em] uppercase text-[#71717A]">NAVIGATION</h4>
            <ul className="space-y-4">
              {[
                { name: "Courses", href: "#courses" },
                { name: "Why Us", href: "#why-us" },
                { name: "About", href: "#about" },
                { name: "Mentors", href: "#mentors" },
                { name: "Outcomes", href: "#outcomes" }
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#A1A1AA] hover:text-white transition-all uppercase tracking-widest font-bold"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div className="space-y-10">
            <h4 className="text-[10px] font-black tracking-[0.3em] uppercase text-[#71717A]">FOUNDATION</h4>
            <ul className="space-y-4">
              {[
                { name: "Privacy Policy", href: "/privacy-policy" },
                { name: "Terms & Conditions", href: "/terms-conditions" },
                { name: "Blogs", href: "/blogs" }
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#A1A1AA] hover:text-white transition-all uppercase tracking-widest font-bold"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-start md:items-center gap-12">
          <div className="space-y-2">
            <p className="text-[10px] text-[#71717A] uppercase tracking-[0.2em] font-black">
              © {currentYear} BULLSHIVE ACADEMY. ALL SYSTEMS OPERATIONAL.
            </p>
            <p className="text-[10px] text-[#A1A1AA] uppercase tracking-wide font-bold">
              Support: info@bullshive.com | bullshiveofficial@gmail.com | +91 8796981931
            </p>
          </div>
          <div className="md:text-right">
            <p className="text-[9px] text-[#71717A] max-w-lg uppercase tracking-widest leading-loose font-bold">
              Risk Warning: Trading involves significant risk of loss. Only trade with capital you can afford to lose.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
