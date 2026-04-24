"use client";

import PageHero from "@/components/PageHero";
import TopNavBar from "@/components/TopNavBar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { useParams } from "next/navigation";
import Link from "next/link";

const blogContent = {
  "how-to-start-trading-india-2026": {
    title: "How to Start Trading in India: A Complete Beginner’s Guide (2026)",
    date: "April 04, 2026",
    category: "MARKET EDUCATION",
    image: "https://images.unsplash.com/photo-1611974714014-4b50d1bbff3f?q=80&w=1000&auto=format&fit=crop",
    content: `
      <h3>Introduction</h3>
      <p>Trading in the stock market has become one of the most popular ways to build wealth in India. However, many beginners enter the market without proper knowledge and end up facing losses. At Bullshive, we believe that trading is not about luck — it is a skill that requires the right education, strategy, and discipline. In this guide, you will learn everything you need to start trading the right way.</p>
      
      <h3>What is Trading in the Stock Market?</h3>
      <p>Trading means buying and selling financial assets like stocks to make a profit. Traders aim to take advantage of price movements in the market. There are different types of trading: <strong>Intraday Trading</strong>, <strong>Swing Trading</strong>, and <strong>Positional Trading</strong>. Each type has its own strategy and risk level.</p>

      <h3>Steps to Start Trading in India</h3>
      <ol>
        <li><strong>Learn the Basics:</strong> Before entering the market, it is important to understand how the stock market works, basic trading terms (BSE, NSE, Nifty, Sensex), and the importance of risk management.</li>
        <li><strong>Choose a Reliable Broker:</strong> To start trading, you need a Demat and Trading account with a SEBI-registered broker. Select one that provides a stable terminal and low latency execution.</li>
        <li><strong>Start with a Demo or Small Capital:</strong> Avoid investing large amounts in the beginning. Start small and focus on learning the mechanical process of execution before scaling.</li>
        <li><strong>Learn Technical Analysis:</strong> Understanding institutional liquidity, price action, and volume profile is essential for making informed decisions.</li>
        <li><strong>Follow Risk Management:</strong> Never risk more than you can afford to lose. Always use stop-loss and proper position sizing. Protecting your capital is rule number one.</li>
      </ol>

      <h3>Common Mistakes Beginners Make</h3>
      <ul>
        <li>Trading without foundational knowledge</li>
        <li>Following random signals or "tips"</li>
        <li>Overtrading and letting emotions dictate execution</li>
        <li>Ignoring strict risk management protocols</li>
      </ul>

      <h3>Importance of Trading Psychology</h3>
      <p>Emotions like fear and greed can impact your decisions. Successful traders focus on discipline and consistency rather than seeking quick, dopamine-driven profits. You must treat trading as a professional business.</p>

      <h3>Why Learning Trading is Important</h3>
      <p>Trading is not a shortcut to wealth. Without proper education, losses are inevitable. Learning from the right source helps you build confidence, avoid common pitfalls, and trade with a clear institutional edge.</p>

      <h3>Learn Trading the Right Way with Bullshive</h3>
      <p>At Bullshive, we focus on:
      <ul>
        <li>Structured institutional-grade education</li>
        <li>Real market strategies and price action mastery</li>
        <li>Rigorous risk management & discipline</li>
        <li>Skill-based learning (No signals, no shortcuts)</li>
      </ul>
      Over 500+ students have already started their professional trading journey with Bullshive.</p>

      <h3>Conclusion</h3>
      <p>Starting trading in India is accessible, but becoming a successful professional requires the right mindset and knowledge. If you are serious about mastering the markets, focus on building skills that last a lifetime.</p>
    `
  }
};

export default function BlogDetailPage() {
  const { slug } = useParams();
  const blog = blogContent[slug as keyof typeof blogContent] || blogContent["how-to-start-trading-india-2026"];

  return (
    <main className="bg-[#0A0A0A] min-h-screen text-white relative overflow-hidden">
      <TopNavBar />
      
      <PageHero 
        title={blog.title}
        kicker={`00 / ${blog.category}`}
        subtitle={`PUBLISHED ON ${blog.date} • BY BULLSHIVE RISK DESK`}
      />

      <article className="max-w-7xl mx-auto px-6 pb-24 pt-0 relative z-10">
        <div className="mb-12">
          <Link 
            href="/blogs" 
            className="inline-flex items-center gap-3 text-red-500 text-[10px] font-black tracking-[0.4em] uppercase hover:text-white transition-all group"
          >
            <span className="transition-transform group-hover:-translate-x-2">←</span> BACK TO TERMINAL
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Main Content Column */}
          <div className="lg:col-span-8">
            <div className="relative aspect-video rounded-2xl overflow-hidden mb-12 border border-white/10 glass-tier-1">
              <img 
                src={blog.image} 
                className="w-full h-full object-cover grayscale brightness-75 hover:grayscale-0 transition-all duration-700"
                alt={blog.title} 
              />
            </div>

            <div 
              className="glass-tier-1 p-8 md:p-12 relative overflow-hidden transition-all duration-500 blog-content-flow"
              dangerouslySetInnerHTML={{ __html: blog.content }}
            />

            <div className="mt-16 flex items-center justify-between border-t border-white/5 pt-12">
              <div className="space-y-2">
                <span className="block text-[10px] text-white/20 font-black tracking-widest uppercase">ENCRYPTED SOURCE</span>
                <span className="block text-xs text-white/40 font-bold uppercase tracking-tighter">BULLSHIVE ANALYSIS HUB v2.0</span>
              </div>
              <div className="w-12 h-12 glass-tier-2 flex items-center justify-center rounded-xl p-3">
                 <div className="w-full h-full bg-red-600 rounded-sm animate-pulse" />
              </div>
            </div>
          </div>

          {/* Sidebar / Metadata Column */}
          <aside className="lg:col-span-4 space-y-8">
            <div className="glass-tier-2 p-8 border-l-2 border-red-600">
              <h4 className="text-xs font-black tracking-[0.3em] uppercase text-white mb-6">Article Metadata</h4>
              <div className="space-y-6">
                <div>
                  <span className="block text-[9px] text-white/30 font-black tracking-widest uppercase mb-1">Status</span>
                  <span className="text-xs text-red-500 font-bold tracking-tight">VERIFIED ANALYSIS</span>
                </div>
                <div>
                  <span className="block text-[9px] text-white/30 font-black tracking-widest uppercase mb-1">Complexity</span>
                  <span className="text-xs text-white font-medium">Core Theory</span>
                </div>
                <div>
                  <span className="block text-[9px] text-white/30 font-black tracking-widest uppercase mb-1">Reading Time</span>
                  <span className="text-xs text-white font-medium">~5 Minutes</span>
                </div>
              </div>
            </div>
            
            <div className="glass-tier-1 p-8">
              <h4 className="text-xs font-black tracking-[0.3em] uppercase text-white mb-4">Master the Edge</h4>
              <p className="text-xs text-[#A1A1AA] leading-relaxed mb-6 font-light">
                Institutional trading requires more than just tools. It requires a philosophy of risk and a system of execution.
              </p>
              <Link href="/#courses" className="btn-primary w-full text-[10px] py-3">
                VIEW MASTERCLASS
              </Link>
            </div>
          </aside>
        </div>
      </article>

      <Footer />

      <style jsx global>{`
        .blog-content-flow h3 {
          color: white;
          font-size: 1.5rem;
          font-weight: 900;
          letter-spacing: -0.03em;
          margin-top: 60px;
          margin-bottom: 24px;
          text-transform: uppercase;
          display: flex;
          align-items: center;
          gap: 16px;
        }
        .blog-content-flow h3::before {
          content: "";
          height: 1px;
          flex-grow: 1;
          background: linear-gradient(90deg, transparent, rgba(239, 68, 68, 0.2), transparent);
          order: 2;
        }
        .blog-content-flow p {
          margin-bottom: 24px;
          font-size: 1rem;
          line-height: 1.8;
          color: #A1A1AA;
          font-weight: 300;
        }
        .blog-content-flow ul, .blog-content-flow ol {
          margin-bottom: 32px;
          padding-left: 0;
          list-style-type: none;
        }
        .blog-content-flow li {
          margin-bottom: 16px;
          color: #A1A1AA;
          position: relative;
          padding-left: 28px;
          font-size: 0.95rem;
          font-weight: 300;
        }
        .blog-content-flow li::before {
          content: "—";
          position: absolute;
          left: 0;
          color: #EF4444;
          font-weight: 900;
          opacity: 0.6;
        }
        .blog-content-flow strong {
          color: white;
          font-weight: 700;
        }
        .blog-content-flow a {
          color: #EF4444;
          text-decoration: underline;
          text-underline-offset: 4px;
        }
      `}</style>
    </main>
  );
}
