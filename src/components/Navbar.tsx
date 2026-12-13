import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, BarChart3, Download, Menu, X } from "lucide-react";
import { useCallback, useEffect, useState, type MouseEvent } from "react";
import { PORTFOLIO_DATA } from "../data/portfolioData";

export function Navbar() {
  const prefersReducedMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const ids = PORTFOLIO_DATA.navLinks.map((l) => l.id);

    const onScroll = () => {
      setScrolled(window.scrollY > 28);
      const triggerY = window.innerHeight * 0.35;
      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= triggerY) {
          current = id;
        }
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        current = ids[ids.length - 1];
      }
      setActiveId(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const scrollToSection = useCallback(
    (e: MouseEvent<HTMLElement>, href: string) => {
      if (!href.startsWith("#")) return;
      const target = document.getElementById(href.slice(1));
      if (!target) return;
      e.preventDefault();
      if (e.detail !== 0) {
        (e.currentTarget as HTMLElement).blur();
      }
      setMobileOpen(false);
      target.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "start",
      });
    },
    [prefersReducedMotion]
  );

  return (
    <>
      <header className="fixed left-0 right-0 top-0 z-50 w-full px-3 pt-3 sm:px-6 sm:pt-4">
        <nav
          aria-label="Main navigation"
          className={`mx-auto flex w-full max-w-6xl items-center justify-between gap-3 rounded-2xl px-4 py-2.5 transition-all duration-300 sm:px-5 ${
            scrolled
              ? "border border-white/12 bg-[#0A0F1E]/88 shadow-[0_20px_50px_-16px_rgba(0,0,0,0.85)] backdrop-blur-xl"
              : "border border-white/[0.06] bg-[#070912]/65 backdrop-blur-md"
          }`}
        >
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => scrollToSection(e, "#home")}
            className="flex min-w-0 items-center gap-2.5 rounded-xl focus:outline-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF]"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#00D4FF]/35 bg-[#0E1424] text-[#00D4FF] shadow-[0_0_20px_rgba(0,212,255,0.2)]">
              <BarChart3 className="h-4 w-4" />
            </span>
            <span className="truncate font-mono text-xs font-medium tracking-wider text-white sm:text-sm">
              <span className="font-bold text-white">ADITYA BHOI</span>
              <span className="hidden text-[#94A3B8] sm:inline"> / </span>
              <span className="hidden gradient-text-analytics font-semibold sm:inline">DATA ANALYST</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <ul className="hidden items-center gap-0.5 lg:flex">
            {PORTFOLIO_DATA.navLinks.map((link) => {
              const isActive = activeId === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={link.href}
                    onClick={(e) => scrollToSection(e, link.href)}
                    className={`relative rounded-xl px-3 py-2 text-xs font-medium transition-colors focus:outline-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF] ${
                      isActive ? "text-white" : "text-[#B8C5D6] hover:text-white"
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="analyticsActiveNav"
                        transition={{ type: "spring", stiffness: 360, damping: 30 }}
                        className="absolute inset-x-2 bottom-1 h-[2px] rounded-full bg-gradient-to-r from-[#00D4FF] to-[#8B5CF6]"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Desktop Right Hire Me CTA */}
          <a
            href="#contact"
            onClick={(e) => scrollToSection(e, "#contact")}
            className="hidden shrink-0 items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-[#00D4FF] to-[#8B5CF6] px-4 py-2 text-xs font-bold text-[#070912] shadow-[0_0_22px_rgba(0,212,255,0.28)] transition-all hover:scale-[1.03] hover:shadow-[0_0_30px_rgba(139,92,246,0.45)] lg:inline-flex"
          >
            <span>Hire Me</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          {/* Mobile Hamburger (Resume button lives cleanly in Hero & Mobile Drawer) */}
          <div className="flex shrink-0 items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={() => setMobileOpen((p) => !p)}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/12 bg-[#0E1424] text-white transition-colors hover:border-[#00D4FF]/60"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-drawer"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-[#070912]/98 px-5 pb-8 pt-24 backdrop-blur-2xl lg:hidden"
          >
            <nav aria-label="Mobile navigation">
              <ul className="space-y-2.5">
                {PORTFOLIO_DATA.navLinks.map((link, idx) => {
                  const isActive = activeId === link.id;
                  return (
                    <motion.li
                      key={link.id}
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.25, delay: idx * 0.035 }}
                    >
                      <a
                        href={link.href}
                        onClick={(e) => scrollToSection(e, link.href)}
                        className={`flex items-center justify-between rounded-2xl border px-5 py-3.5 font-display text-lg font-semibold ${
                          isActive
                            ? "border-[#00D4FF]/50 bg-[#00D4FF]/10 text-white"
                            : "border-white/8 bg-[#0E1424]/75 text-[#94A3B8]"
                        }`}
                      >
                        <span>{link.label}</span>
                        <span className="font-mono text-xs text-[#00D4FF]">
                          0{idx + 1}
                        </span>
                      </a>
                    </motion.li>
                  );
                })}
              </ul>
            </nav>

            <div className="mt-6 border-t border-white/10 pt-5">
              <a
                href={PORTFOLIO_DATA.identity.resumeHref}
                download="Aditya-Bhoi-Resume.pdf"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#00D4FF] to-[#8B5CF6] py-3.5 text-sm font-semibold text-[#070912]"
              >
                <Download className="h-4 w-4" />
                <span>{PORTFOLIO_DATA.identity.resumeLabel}</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
