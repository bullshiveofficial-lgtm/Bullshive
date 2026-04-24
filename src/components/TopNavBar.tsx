"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const NAV_LINKS = [
  { label: "COURSES", href: "#courses" },
  { label: "WHY US", href: "#why-us" },
  { label: "ABOUT", href: "#about" },
  { label: "MENTORS", href: "#mentors" },
  { label: "RESULTS", href: "#outcomes" },
  { label: "FAQ", href: "#faq" },
  { label: "BLOG", href: "/blogs" },
];

export default function TopNavBar() {
  const router = useRouter();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const isHome = pathname === "/";
  const [initialOpacity, setInitialOpacity] = useState(isHome ? 0 : 1);

  useEffect(() => {
    // Sync initial opacity with pathname changes
    setInitialOpacity(pathname === "/" ? 0 : 1);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    if (href.startsWith("/")) { router.push(href); return; }
    if (pathname !== "/") { router.push(`/${href}`); return; }
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    /*
      z-[30] — always sits above the page-content wrapper (z-20)
               and the hero canvas (z-10).

      Opacity is controlled by GSAP (starts at 0, animated to 1 during
      Phase 2 of the hero scroll). CSS class changes only affect the
      background blur/border — not opacity — so GSAP can own that value.

      Height is always allocated (py-3 / py-5) so that reserved space
      prevents any layout shift. visibility is never "hidden".
    */
    <nav
      id="main-nav"
      className={`
        fixed top-0 left-0 right-0 z-[30]
        border-b transition-all duration-500 h-20 md:h-24
        flex items-center
        ${scrolled
          ? "bg-black/60 backdrop-blur-xl border-white/10 shadow-2xl"
          : "bg-transparent border-transparent"
        }
      `}
      /* Opacity starts at 0 on home (GSAP entrance); 1 elsewhere */
      style={{ opacity: initialOpacity }}
    >
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo */}
        <a
          href="/"
          onClick={(e) => handleNav(e, "/")}
          className="flex items-center gap-2 md:gap-3 active:scale-95 transition-transform group"
        >
          <img
            id="nav-logo-image"
            src="/assets/Logo/Logo 2.png"
            alt="Bullshive Logo"
            className="h-8 md:h-10 w-auto transition-all"
          />
          <span className="hidden sm:inline-block text-lg md:text-xl font-bold tracking-tighter text-white uppercase italic">
            BULLSHIVE
          </span>
        </a>

        {/* Nav links */}
        <ul className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map(({ label, href }) => (
            <li key={label}>
              <a
                href={href}
                onClick={(e) => handleNav(e, href)}
                className="text-[10px] font-black tracking-[0.3em] text-[#A1A1AA] hover:text-white transition-colors relative group/link"
              >
                {label}
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-red-600 transition-all duration-300 group-hover/link:w-full" />
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className="flex items-center gap-6">
          <a
            href="#contact"
            onClick={(e) => handleNav(e, "#contact")}
            className="btn-primary !py-2 !px-5 !text-[9px] uppercase tracking-widest"
          >
            JOIN ACADEMY
          </a>
        </div>
      </div>
    </nav>
  );
}
