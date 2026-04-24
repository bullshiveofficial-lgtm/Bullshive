"use client";

import PageHero from "@/components/PageHero";
import TopNavBar from "@/components/TopNavBar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import Link from "next/link";
import { useEffect } from "react";
import gsap from "gsap";

const blogs = [
  {
    slug: "how-to-start-trading-india-2026",
    title: "How to Start Trading in India: A Complete Beginner’s Guide (2026)",
    excerpt: "Learn how to start trading in India with this complete beginner’s guide. Understand stock market basics, strategies, and risk management with Bullshive.",
    date: "April 04, 2026",
    category: "MARKET EDUCATION",
    image: "https://images.unsplash.com/photo-1611974714014-4b50d1bbff3f?q=80&w=1000&auto=format&fit=crop"
  }
];

export default function BlogsPage() {
  useEffect(() => {
    // Reveal any sections that might be hidden by generic flash-fix classes
    gsap.set('.footer', { opacity: 1, visibility: 'visible' });
  }, []);

  return (
    <main className="bg-[#0A0A0A] min-h-screen text-white relative overflow-hidden">
      <TopNavBar />
      <PageHero
        title="The Knowledge Base"
        kicker="00 / RESEARCH & ANALYSIS"
        subtitle="Insights from the risk desk. We break down institutional theory into actionable market edge."
      />

      <section className="px-6 md:px-12 pb-24 pt-0 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogs.map((blog, idx) => (
              <motion.div
                key={blog.slug}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="group"
              >
                <Link href={`/blogs/${blog.slug}`} className="block h-full">
                  <div className="glass-tier-1 h-full flex flex-col p-5 hover:border-white/30 transition-all duration-500">
                    <div className="relative aspect-video rounded-xl overflow-hidden mb-6 border border-white/10">
                      <img 
                        src={blog.image} 
                        alt={blog.title} 
                        className="w-full h-full object-cover grayscale brightness-75 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" 
                      />
                      <div className="absolute top-3 left-3">
                        <span className="bg-red-600 text-white text-[8px] tracking-[0.2em] font-black px-2.5 py-1 rounded-sm uppercase">
                          {blog.category}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 text-[9px] tracking-[0.2em] text-[#71717A] font-black uppercase mb-3">
                      <span>{blog.date}</span>
                      <span className="w-1 h-1 bg-white/10 rounded-full" />
                      <span>5 MIN READ</span>
                    </div>

                    <h3 className="text-lg md:text-xl text-white font-bold mb-4 group-hover:text-red-500 transition-colors leading-tight tracking-tight">
                      {blog.title}
                    </h3>
                    
                    <p className="text-xs text-[#A1A1AA] mb-8 font-light leading-relaxed line-clamp-3">
                      {blog.excerpt}
                    </p>

                    <div className="mt-auto flex items-center justify-between pt-6 border-t border-white/5">
                      <div className="flex items-center gap-2 text-white/40 text-[9px] tracking-[0.3em] font-black uppercase transition-all group-hover:text-red-500 group-hover:gap-4">
                        READ ANALYSIS <span>→</span>
                      </div>
                      <div className="w-1.5 h-1.5 rounded-full bg-red-600/20 group-hover:bg-red-600 transition-colors duration-500" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
